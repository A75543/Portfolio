import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

export default function Resume() {
  return (
    <section id="resume" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Resume</h2>
        <div className="max-w-4xl mx-auto">
          {/* Education */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold mb-4 text-gray-900">Education</h3>
            <div className="border-l-4 border-blue-500 pl-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-xl font-medium text-gray-900">California State University East Bay</h4>
                  <p className="text-lg text-gray-700">
                    Bachelor of Science in Computer Engineering, Minor in Computer Science
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-gray-600">Hayward, CA</p>
                  <p className="text-gray-600">May 2025</p>
                </div>
              </div>
              <p className="text-gray-600 font-medium">
                Organizations/Awards: IEEE Region 6 Student Presentation winner
              </p>
            </div>
          </div>

          {/* Experience */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold mb-4 text-gray-900">Experience</h3>

            {/* AWS Position */}
            <div className="mb-6 border-l-4 border-blue-500 pl-4">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-2">
                <div>
                  <h4 className="text-xl font-medium text-gray-900">Cloud Hardware Development Engineer</h4>
                  <p className="text-lg text-gray-700 font-medium">Amazon (AWS)</p>
                </div>
                <div className="sm:text-right">
                  <p className="text-gray-600">Cupertino, CA</p>
                  <p className="text-gray-600">October 2025 - Present</p>
                </div>
              </div>
              <ul className="list-disc list-outside ml-5 mt-2 space-y-1 text-gray-700">
                <li>Owned end-to-end PCBA development across the NPI lifecycle in an ODM model, coordinating engineering deliverables, evaluating second-source components, and driving board readiness through development milestones.</li>
                <li>Reviewed schematics and block diagrams, assessing component selection, signal routing, and data paths across PCIe, Ethernet, SPI, UART, and I2C interfaces.</li>
                <li>Assessed PCB stackup designs and power sequencing during hardware design reviews.</li>
                <li>Standardized the PCBA Operational Readiness Review process, documenting ownership, escalation paths, approval responsibilities, and tape-out criteria in a centralized team wiki.</li>
                <li>Developed a hardware service runbook for a new 2U server platform, documenting architecture, FRU replacement procedures, cabling, and connector references in collaboration with the ODM.</li>
                <li>Used AI tools and agents to support hardware design reviews, accelerate failed-host triage, and automate ORR Jira ticket creation.</li>
              </ul>
            </div>

            {/* Cisco Position */}
            <div className="mb-6 border-l-4 border-blue-500 pl-4">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-2">
                <div>
                  <h4 className="text-xl font-medium text-gray-900">Technical Intern I</h4>
                  <p className="text-lg text-gray-700 font-medium">Cisco Systems</p>
                </div>
                <div className="sm:text-right">
                  <p className="text-gray-600">San Jose, CA</p>
                  <p className="text-gray-600">May 2025 - September 2025</p>
                </div>
              </div>
              <ul className="list-disc list-outside ml-5 mt-2 space-y-1 text-gray-700">
                <li>Executed PCB bring-up and rework of mezzanine prototype boards for an Enterprise Firewall System, performing impedance checks, retimer power sequencing, reset validation, EEPROM programming, signal tracing, and DMM measurements.</li>
                <li>Developed Python scripts to automate EDVT procedures while supporting environmental testing, Thermotron connectivity, and Linux-based hardware troubleshooting.</li>
              </ul>
            </div>

            {/* Research Assistant Position */}
            <div className="mb-6 border-l-4 border-green-500 pl-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-xl font-medium text-gray-900">Student Research Assistant</h4>
                  <p className="text-lg text-gray-700 font-medium">California State University, East Bay</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-600">Hayward, CA</p>
                  <p className="text-gray-600">January 2024 - May 2024</p>
                </div>
              </div>
              <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700">
                <li>Automated large-scale data extraction and entry using Python for thermochemical modeling.</li>
                <li>Analyzed datasets and formatted outputs for high-accuracy simulations and data reporting.</li>
                <li>Contributed to automation of scientific workflows for chemical engineering research.</li>
              </ul>
            </div>
          </div>

          {/* Leadership */}
          <div className="mb-8">
            <h3 className="text-2xl font-semibold mb-4 text-gray-900">Leadership</h3>
            <div className="border-l-4 border-yellow-500 pl-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-xl font-medium text-gray-900">
                    Chair - Institute of Electrical and Electronic Engineers (IEEE)
                  </h4>
                  <p className="text-lg text-gray-700 font-medium">California State University, East Bay</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-600">Hayward, CA</p>
                  <p className="text-gray-600">August 2023 – May 2025</p>
                </div>
              </div>
              <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700">
                <li>Led members through technical events, speaker panels, and engineering workshops.</li>
                <li>Fostered collaboration and career development for engineering students.</li>
              </ul>
            </div>
          </div>

          {/* Download Button */}
          <div className="text-center">
            <Button asChild size="lg">
              <a href="/resume.pdf" download="Alberto Rosas Resume.pdf">
                <Download className="mr-2 h-4 w-4" /> Download Full Resume
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
