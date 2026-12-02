export default function Skills() {
  const skillCategories = [
    {
      category: "Hardware Design",
      skills: ["PCB Design", "Digital Circuit Design", "VLSI Layout", "PCB Stackup Review", "Component Datasheet Analysis", "Power Sequencing"],
    },
    {
      category: "Programming & Development",
      skills: ["C/C++", "Python", "Verilog/VHDL", "Linux", "Microcontroller Programming", "Embedded Systems"],
    },
    {
      category: "Hardware Validation",
      skills: ["Digital and Analog Circuit Debugging", "PCB Bring-up", "Oscilloscope", "Logic Analyzer", "Signal Tracing", "Environmental Testing"],
    },
    {
      category: "Tools & Interfaces",
      skills: ["Cadence Allegro", "Autodesk Fusion 360", "PCIe", "Ethernet", "SPI", "UART", "I2C"],
    },
  ]

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-12">Skills & Expertise</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
              <h3 className="text-xl font-semibold mb-4 text-gray-900 border-b-2 border-blue-500 pb-2">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
