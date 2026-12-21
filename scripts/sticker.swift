// Turns a photo into a die-cut sticker: lifts the subject off its background, trims it, and adds
// a white edge. Uses the same on-device cut-out as "Copy Subject" in Photos. macOS 14 or later.
//
//   npm run sticker -- ~/Desktop/keyboard.jpg keyboard
//
// writes src/assets/stickers/keyboard.png. Add a number to change the white edge (default 5, as a
// % of the longest side).
import AppKit
import CoreImage
import CoreImage.CIFilterBuiltins
import Vision

func fail(_ message: String) -> Never {
  FileHandle.standardError.write(Data((message + "\n").utf8))
  exit(1)
}

let args = Array(CommandLine.arguments.dropFirst())
guard args.count >= 2 else { fail("Usage: npm run sticker -- <photo> <name> [edge %]") }
let input = URL(fileURLWithPath: (args[0] as NSString).expandingTildeInPath)
let output = URL(fileURLWithPath: "src/assets/stickers/\(args[1]).png")
let edge = (args.count > 2 ? Double(args[2]) ?? 5 : 5) / 100
let target = 720.0  // longest side of the cut-out in px, plenty for a ~200px sticker

guard let photo = CIImage(contentsOf: input, options: [.applyOrientationProperty: true]) else {
  fail("Can't read \(input.path)")
}
// Flatten onto white so transparent product shots work too.
let flat = photo.composited(over: CIImage(color: .white).cropped(to: photo.extent))
let context = CIContext()

let request = VNGenerateForegroundInstanceMaskRequest()
let handler = VNImageRequestHandler(ciImage: flat)
try handler.perform([request])
guard let found = request.results?.first else {
  fail("No clear subject found. Try a photo on a plain background that contrasts with the object.")
}
let cutBuffer = try found.generateMaskedImage(
  ofInstances: found.allInstances, from: handler, croppedToInstancesExtent: true)

var cut = CIImage(cvPixelBuffer: cutBuffer)
let scale = target / max(cut.extent.width, cut.extent.height)
let resize = CIFilter.lanczosScaleTransform()
resize.inputImage = cut
resize.scale = Float(scale)
cut = resize.outputImage!

// White edge: grow the silhouette, then soften it so corners come out round like a cut sticker.
let pad = target * edge
let canvas = cut.extent.insetBy(dx: -pad * 1.3, dy: -pad * 1.3).integral
let clear = CIImage(color: .clear).cropped(to: canvas)
let white = cut.composited(over: clear).applyingFilter(
  "CIColorMatrix",
  parameters: [
    "inputRVector": CIVector(x: 0, y: 0, z: 0, w: 1), "inputGVector": CIVector(x: 0, y: 0, z: 0, w: 1),
    "inputBVector": CIVector(x: 0, y: 0, z: 0, w: 1), "inputAVector": CIVector(x: 0, y: 0, z: 0, w: 1),
  ])
let grown = white
  .applyingFilter("CIMorphologyMaximum", parameters: ["inputRadius": pad])
  .applyingGaussianBlur(sigma: pad * 0.22)
  .applyingFilter(
    "CIColorMatrix",
    parameters: [
      "inputRVector": CIVector(x: 0, y: 0, z: 0, w: 0), "inputGVector": CIVector(x: 0, y: 0, z: 0, w: 0),
      "inputBVector": CIVector(x: 0, y: 0, z: 0, w: 0), "inputAVector": CIVector(x: 0, y: 0, z: 0, w: 8),
      "inputBiasVector": CIVector(x: 1, y: 1, z: 1, w: -3.5),
    ])
  .applyingFilter("CIColorClamp")
  .cropped(to: canvas)

try FileManager.default.createDirectory(
  at: output.deletingLastPathComponent(), withIntermediateDirectories: true)
try context.writePNGRepresentation(
  of: cut.composited(over: grown).cropped(to: canvas), to: output, format: .RGBA8,
  colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
print("Wrote \(output.relativePath) (\(Int(canvas.width))×\(Int(canvas.height)))")
