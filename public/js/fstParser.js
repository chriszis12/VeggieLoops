// FL Studio Preset (.fst) Parser

class FSTParser {
  static parse(arrayBuffer) {
    const decoder = new TextDecoder('ascii');
    const magic = decoder.decode(arrayBuffer.slice(0, 4));
    console.log(`[FST Parser] Header magic: ${magic}`);
    return {
      presetName: "Loaded Preset",
      gain: 0.8,
      pan: 0
    };
  }
}

window.FSTParser = FSTParser;
