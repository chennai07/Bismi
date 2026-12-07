export type Service = {
  name: string
  shortName: string
  description: string
  issues: string[]
  price: string
  image: string
  layoutClass: string
  id: string
}

export const services: Service[] = [
  { id: 'refrigerator', shortName: 'Refrigerator', name: 'Refrigerator Repair', description: 'Cooling issues, compressor repair, gas charging, thermostat and leakage.', issues: ['Not cooling', 'Water leakage', 'Unusual noise', 'Freezer trouble'], price: 'Request a Quote', image: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=1500&q=85', layoutClass: 'service-fridge' },
  { id: 'washing-machine', shortName: 'Washing Machine', name: 'Washing Machine Repair', description: 'Drum problems, motor repair, water leakage, drainage and spinning issues.', issues: ['Won’t spin', 'Water not draining', 'Excess vibration', 'Cycle won’t start'], price: 'Request a Quote', image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=1500&q=85', layoutClass: 'service-washing' },
  { id: 'oven', shortName: 'Oven', name: 'Oven Repair', description: 'Heating issues, electrical faults, temperature controls and maintenance.', issues: ['Not heating', 'Uneven temperature', 'Control issue', 'Door won’t close'], price: 'Request a Quote', image: 'https://images.unsplash.com/photo-1588854337115-1c67d9247e4d?auto=format&fit=crop&w=1500&q=85', layoutClass: 'service-oven' },
  { id: 'water-heater', shortName: 'Water Heater', name: 'Water Heater Repair', description: 'Heating element, thermostat, water leakage and installation.', issues: ['No hot water', 'Water leakage', 'Temperature issue', 'Installation help'], price: 'Request a Quote', image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1500&q=85', layoutClass: 'service-heater' },
]
