import type { DeptId } from "../content";

// Coordinates are percentages of the uncropped lab photographs.
type Detail = [x: number, y: number, title: string, note: string];
export const observations: Record<DeptId, Detail[]> = {
  physics: [
    [61, 62, "Telescope", "Look through the eyepiece and line up the crosshairs with a single colour in the spectrum."],
    [76, 60, "Prism table", "A prism placed here bends each wavelength of light through a slightly different angle."],
    [72, 78, "Circular scale", "Read the scale before and after turning the telescope. The difference gives the angle between the two positions."],
  ],
  chemistry: [
    [43, 66, "Reagent shelf", "Two clear solutions can look identical. Check the chemical name and concentration before measuring either one."],
    [60, 82, "Bench sink", "Where should a used solution go? Its composition determines which waste container to use."],
    [83, 65, "Gas line", "Trace the tubing back to the tap. A secure connection is one of the first checks before lighting a burner."],
  ],
  mathematics: [
    [42, 64, "Computer models", "Change one input in a model and run it again. How much does the prediction move?"],
    [69, 74, "Perspective", "Follow the top edges of the monitors. Parallel lines in the room appear to converge in the photograph."],
    [56, 48, "Sampling", "Suppose you survey only the back row. Would their answers represent the whole class?"],
  ],
  forensic: [
    [42, 85, "Evidence marker 12", "The number links an item in the scene photograph to the same item in the evidence log."],
    [70, 49, "Scene boundary", "The tape limits access. Each person who enters could leave a new print or transfer a fibre."],
    [71, 88, "Gloves", "Changing gloves between items helps prevent traces from one sample reaching another."],
  ],
  environment: [
    [22, 76, "Flame photometer", "A sample enters a flame. The instrument measures light emitted by elements such as sodium and potassium."],
    [38, 80, "Sample preparation", "If a sample is too concentrated, dilute it and record the ratio to recover the original concentration."],
    [18, 33, "Reference solutions", "Solutions of known concentration help turn a reading on the instrument into a concentration."],
  ],
};
