/* Shared data for v1 and v2 — edit contact, categories and products here. */
/* ===========================================================
   MJ Welding & Safety Corp — site script
   >>> EDIT CONTACT DETAILS HERE <<<
   (IndiaMART hides the phone/email, so add the real ones.)
   =========================================================== */
const CONFIG = {
  phone: "+91 98118 09168",      // display phone
  whatsapp: "919811809168",      // digits only, with country code
  email: "sanjay.kalra@mjwelding.in"
};

const IMG = "../images/"; // pages live in v1/ v2/ v3/

const CATEGORIES = [
  { id: "spares",     name: "Robot Spare Parts",     img:"abb-robot-spares-part-500x500.jpg" },
  { id: "controller", name: "Robotic Controller",    img:"controller-tm-1400-g3-pasonic-500x500.jpg" },
  { id: "servo",      name: "Servo Motor",           img:"servo-motor-motoman-500x500.jpg" },
  { id: "pendant",    name: "Robot Control System",  img:"abb-robot-teach-pendant-500x500.jpg" },
  { id: "torch",      name: "MIG Welding Torch",     img:"torch-assy-panasonic-ta-1400-500x500.jpg" },
  { id: "laser",      name: "Laser Welding Machine", img:"laser-welding-machine-500x500.jpeg" },
  { id: "cleaning",   name: "Weld Cleaning Machine", img:"robotic-torch-cleaning-station-500x500.jpg" },
  { id: "encoder",    name: "Motor Encoder",         img:"encoder-for-motor-motoman-500x500.jpg" },
  { id: "tip",        name: "Contact Tip",           img:"tip-body-panasonic-500x500.jpg" },
  { id: "system",     name: "Robotic Welding System",img:"crp-rh14-10-500x500.png" },
  { id: "gas",        name: "Gas Saver",             img:"imtemp1648632011-500x500.png" },
  { id: "feeder",     name: "Wire Feeder",           img:"wire-feder-brecket-assy-motoman-500x500.jpg" }
];

// price: number (₹ per piece) or null = "Get Latest Price"
const PRODUCTS = [
  // Robot Spare Parts
  { c:"spares", n:"ABB Robot Spare Part", b:"ABB", p:55000, img:"abb-robot-spare-part-1000x1000.png",
    s:{ "Phase":"Three Phase", "Usage":"Robotics Industry", "Material":"Aluminium, PCB & Electronic Components" } },
  { c:"spares", n:"Panasonic TM 1400 Robot Spare Part (Shock Sensor)", b:"Panasonic", p:40000, img:"panasonic-tm-1400-robot-spare-part-1000x1000.png",
    s:{ "Model":"TM 1400", "Phase":"Single Phase", "Usage":"Robotics Industry" } },
  { c:"spares", n:"Motoman Liner Cable", b:"Motoman", p:2000, img:"motoman-liner-cable-robot-spare-part-1000x1000.png",
    s:{ "Conductor":"Copper", "Length":"1.5 m", "Insulation":"PVC", "Colour":"Black", "MOQ":"5 pieces" } },
  { c:"spares", n:"Motoman Robot Side Gear", b:"Motoman", p:1800, img:"motoman-robot-side-gear-1000x1000.png",
    s:{ "Material":"Mild Steel", "Diameter":"2.5 inch", "Finish":"Silver", "MOQ":"3 pieces" } },
  { c:"spares", n:"Motoman Robot Pressure Roller", b:"Motoman", p:3000, img:"motoman-robot-pressure-roller-1000x1000.png",
    s:{ "Material":"Stainless Steel", "Operation":"Fully Automatic", "Usage":"Robotics", "MOQ":"5 pieces" } },
  { c:"spares", n:"Motoman Pressure Handle", b:"Motoman", p:2000, img:"pressure-handle-motoman-500x500.jpg",
    s:{ "Size":"3 inch", "Colour":"Black" } },
  { c:"spares", n:"DeviceNet Robot Spare Part", b:"Robotics", p:20000, img:"devicenet-robot-spare-part-500x500.jpg",
    s:{ "Phase":"Single Phase", "Material":"Plastic", "Colour":"White & Green" } },
  { c:"spares", n:"Motoman DX100 Teach Pendant Cable", b:"Motoman", p:15000, img:"teach-pandent-cable-dx-100-motoman-500x500.jpg",
    s:{ "Model":"DX 100", "Length":"5 m", "Colour":"Black", "MOQ":"3 pieces" } },

  // Robotic Controller
  { c:"controller", n:"Panasonic TM 1400 G3 Robotic Controller", b:"Panasonic", p:250000, img:"panasonic-tm-1400-g3-robotic-controller-1000x1000.png",
    s:{ "Model":"TM 1400 G3", "Current":"5 A", "Phase":"Three Phase", "Voltage":"220 V AC", "Casing":"Mild Steel" } },
  { c:"controller", n:"ABB Welding Robot Control Card", b:"ABB", p:70000, img:"abb-welding-robot-control-card-1000x1000.png",
    s:{ "Power":"350 W", "Frequency":"60 Hz", "Operation":"Automatic", "MOQ":"10 pieces" } },
  { c:"controller", n:"KUKA KRC4 KPP 600-20 Controller Part", b:"KUKA", p:150000, img:"kuka-krc4-kpp-600-20-robot-controller-part-500x500.jpg",
    s:{ "Model":"KRC4 KPP 600-20", "Input":"480 V / 20 A", "Output":"675 V / 25 A", "Frequency":"60 Hz" } },
  { c:"controller", n:"Robotic Controller Circuit", b:"Robotics", p:50000, img:"robotic-controller-circuit-1000x1000.png",
    s:{ "Power":"10 W", "Operation":"Semi-Automatic", "Material":"PCB & Electronic Components" } },
  { c:"controller", n:"ABB Robotics Controller Circuit Board", b:"ABB", p:22000, img:"abb-robotics-card-controller-circuit-board-500x500.jpg",
    s:{ "Type":"Multilayer", "Power":"10 W", "Thickness":"2 mm" } },
  { c:"controller", n:"Robotic Controller IC Circuit", b:"Panasonic", p:40000, img:"card-panasonic-2--500x500.jpg",
    s:{ "Type":"Interface Controller", "Power":"50 W", "Operation":"Semi-Automatic", "MOQ":"10 pieces" } },

  // Servo Motor
  { c:"servo", n:"Yaskawa Servo Motor SGMGV-09A3A6C", b:"Yaskawa", p:115000, img:"servo-motor-motoman-500x500.jpg",
    s:{ "Model":"SGMGV-09A3A6C", "Power":"850 W", "Voltage":"200 V", "Speed":"3000 rpm", "Encoder":"20-bit Absolute" } },
  { c:"servo", n:"Yaskawa Axis Servo Motor (SGMJV)", b:"Yaskawa", p:70000, img:"yaskawa-axis-servo-motor-1000x1000.jpg",
    s:{ "Series":"SGMJV", "Power":"0.1 kW", "Voltage":"200 V", "Speed":"6000 rpm", "Torque":"1.11 Nm" } },
  { c:"servo", n:"Panasonic Axis Robot Motor", b:"Panasonic", p:30000, img:"panasonic-axis-robot-motor-1000x1000.png",
    s:{ "Power":"0.1 kW", "Voltage":"200 V", "Speed":"5000 rpm", "Torque":"1.11 Nm" } },
  { c:"servo", n:"Yaskawa SGMAV-01ANA-YR15 AC Servo Motor", b:"Yaskawa", p:40000, img:"whatsapp-image-2022-03-24-at-15-59-25-500x500.jpeg",
    s:{ "Power":"100 W", "Voltage":"200 V", "Speed":"3000 rpm", "Torque":"0.9 Nm", "Phase":"Three Phase" } },
  { c:"servo", n:"Fanuc Servo Motor", b:"Fanuc", p:150000, img:"fanuc-servo-motor-500x500.jpg",
    s:{ "Model":"SGMPH01 ANA-YR11", "Power":"250 W", "Voltage":"380 V", "Speed":"3000 rpm" } },

  // Robot Control System (Teach Pendants)
  { c:"pendant", n:"ABB Robot Teach Pendant", b:"ABB", p:150000, img:"abb-robot-teach-pendant-500x500.jpg",
    s:{ "Model":"DSQC 679", "Display":"Digital" } },
  { c:"pendant", n:"Yaskawa DX100 Teach Pendant", b:"Yaskawa", p:100000, img:"teach-pandent-dx-100-500x500.jpg",
    s:{ "Model":"DX 100", "Current":"10 A", "Colour":"White" } },
  { c:"pendant", n:"KUKA Robot Teach Pendant", b:"KUKA", p:150000, img:"kuka-robot-teach-pendant-500x500.jpg",
    s:{ "Display":"Digital", "Body":"Plastic" } },
  { c:"pendant", n:"Fanuc Robot Teach Pendant", b:"Fanuc", p:150000, img:"fanuc-robot-teach-pendant-500x500.jpg",
    s:{ "Display":"Digital", "Body":"Plastic" } },

  // MIG Welding Torch
  { c:"torch", n:"Panasonic TA1400 MIG Welding Torch", b:"Panasonic", p:20000, img:"torch-assy-panasonic-ta-1400-500x500.jpg",
    s:{ "Model":"TA1400", "Type":"Robotic MIG Welding Torch", "Cooling":"Air Cooled", "Frequency":"60 Hz" } },
  { c:"torch", n:"Motoman Robot MIG Welding Torch", b:"Motoman", p:40000, img:"torch-assy-motoman-ma-1400-500x500.jpg",
    s:{ "Output Current":"400 A", "Cooling":"Air Cooled", "Operation":"Automatic", "Frequency":"60 Hz" } },
  { c:"torch", n:"Panasonic TSMWU876 MIG Welding Torch", b:"Panasonic", p:35000, img:"torch-assy-panasonic-tm-1400-500x500.jpg",
    s:{ "Model":"TSMWU876", "Cooling":"Air Cooled", "Size":"410 x 350 x 95 mm", "MOQ":"10 pieces" } },

  // Laser
  { c:"laser", n:"Laser Welding Machine", b:"Laser", p:500000, img:"laser-welding-machine-500x500.jpeg",
    s:{ "Operation":"Semi-Automatic", "Output Current":"600 A", "Usage":"Industrial", "Origin":"Made in India" } },
  { c:"laser", n:"Laser Mould Repair Machine", b:"Laser", p:50000, img:"laser-mould-repair-machine-500x500.png",
    s:{ "Operation":"Semi-Automatic", "Output Current":"600 A", "Usage":"Industrial", "Origin":"Made in India" } },

  // Weld Cleaning
  { c:"cleaning", n:"Robotic MIG Torch Cleaning Machine", b:"Robotics", p:65000, img:"robotic-torch-cleaning-station-500x500.jpg",
    s:{ "Material":"Mild Steel", "Operation":"Automatic", "Colour":"Blue", "Usage":"Robotics Industry" } },
  { c:"cleaning", n:"Robot Torch Cleaning Station", b:"Robotics", p:90000, img:"screenshot-2024-12-17-102052-500x500.png", s:{} },

  // Encoder
  { c:"encoder", n:"Motoman Motor Encoder", b:"Motoman", p:20000, img:"encoder-for-motor-motoman-500x500.jpg",
    s:{ "Motor Type":"AC Motor", "Material":"Plastic", "Colour":"Black" } },
  { c:"encoder", n:"Motoman Servo Motor Encoder", b:"Motoman", p:7500, img:"motoman-motor-encoder-500x500.jpg",
    s:{ "Encoder Type":"Resolver", "Output":"Open Collector, A/B channels", "Supply":"24 V DC", "Mounting":"PCB Mount" } },

  // Contact Tip
  { c:"tip", n:"Panasonic PANA 350 Contact Tip", b:"Panasonic", p:70, img:"tip-body-panasonic-500x500.jpg",
    s:{ "Model":"PANA 350", "Material":"Brass", "Size":"3.5 inch", "MOQ":"5 pieces" } },
  { c:"tip", n:"Tokinarc Contact Tip", b:"Tokinarc", p:75, img:"contact-tip-tokinarc-500x500.jpg",
    s:{ "Material":"Copper", "Size":"1.2 mm", "Usage":"MIG Welding Torch", "MOQ":"20 pieces" } },

  // Systems
  { c:"system", n:"Motoweld SR350 Welding Power Source", b:"Motoweld", p:150000, img:"motoman-sr-350-power-source-500x500.jpg",
    s:{ "Model":"SR350", "Phase":"3 Phase", "Power":"15 kW", "Voltage":"415 V", "Welding Current":"350 A" } },
  { c:"system", n:"CRP Welding Robot (RH20-06-W)",b:"CRP", p:900000, img:"crp-rh14-10-500x500.png",
    s:{ "Welding Type":"MIG", "Robot Body":"CRP RH20-06-W", "Controller":"G4, 6-axis with UPS", "Torch":"350 A air-cooled", "Power Source":"Bingo MIG 350MR + wire feeder" } },
  { c:"system", n:"Arc Welding Machine", b:"New", p:7500, img:"arc-welding-machine-500x500.jpg",
    s:{ "Process":"MMA", "Technology":"Inverter", "Welding Current":"200 A", "Input":"220 V, Single Phase", "Duty Cycle":"60 %" } },

  // Gas saver / Wire feeder
  { c:"gas", n:"Optimetry Gas Saver Machine", b:"Gas Saver", p:11000, img:"imtemp1648632011-500x500.png",
    s:{ "Type":"Regulator Mounted", "Gas":"Oxygen, LPG", "Connection":"1/4 inch", "Material":"Brass" } },
  { c:"feeder", n:"Motoman Wire Feeder", b:"Motoman", p:18000, img:"wire-feder-brecket-assy-motoman-500x500.jpg",
    s:{ "Material":"Mild Steel & Brass", "Output Current":"100 A", "Frequency":"60 Hz" } }
];
