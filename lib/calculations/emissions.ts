// Deterministic emissions calculation module.
// Numbers are always produced here, never by the LLM.

// Australian National Greenhouse Accounts Factors 2025
export const EMISSIONS_FACTORS = {
  electricity_nsw_kwh: 0.552,   // kgCO₂e per kWh (NSW grid, location-based)
  electricity_vic_kwh: 0.888,
  electricity_qld_kwh: 0.807,
  electricity_sa_kwh: 0.297,
  electricity_wa_kwh: 0.693,
  electricity_tas_kwh: 0.153,
  natural_gas_mj: 0.0330,       // kgCO₂e per MJ
  lpg_mj: 0.0594,
  diesel_litre: 2.703,           // kgCO₂e per litre
  petrol_litre: 2.289,
}

// Scope 2: Grid electricity
export function calculateScope2LocationBased(
  kWh: number,
  state: keyof typeof EMISSIONS_FACTORS = 'electricity_nsw_kwh'
): number {
  const factor = EMISSIONS_FACTORS[state] ?? EMISSIONS_FACTORS.electricity_nsw_kwh
  return parseFloat(((kWh * factor) / 1000).toFixed(2)) // tCO₂e
}

// Scope 1: Natural gas
export function calculateScope1Gas(gigajoules: number): number {
  const mj = gigajoules * 1000
  return parseFloat(((mj * EMISSIONS_FACTORS.natural_gas_mj) / 1000).toFixed(2)) // tCO₂e
}

// Intensity: emissions per occupied room-night
export function calculateEmissionsIntensity(
  totalTCO2e: number,
  occupiedRoomNights: number
): number {
  if (occupiedRoomNights === 0) return 0
  return parseFloat(((totalTCO2e * 1000) / occupiedRoomNights).toFixed(1)) // kgCO₂e per room-night
}

// Occupied room-nights from room count, days, and occupancy rate
export function calculateOccupiedRoomNights(
  rooms: number,
  days: number,
  occupancyPct: number
): number {
  return Math.round(rooms * days * (occupancyPct / 100))
}

// Water intensity per occupied room-night
export function calculateWaterIntensity(kilolitres: number, occupiedRoomNights: number): number {
  if (occupiedRoomNights === 0) return 0
  return parseFloat((kilolitres / occupiedRoomNights).toFixed(3))
}

// Energy intensity per occupied room-night
export function calculateEnergyIntensity(kWh: number, occupiedRoomNights: number): number {
  if (occupiedRoomNights === 0) return 0
  return parseFloat((kWh / occupiedRoomNights).toFixed(1))
}
