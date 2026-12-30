import type { EquipmentCategory, EquipmentItem } from '../../types'

/**
 * MOCK DATA — normalized equipment vocabulary used by the mock catalogue.
 * The real backend is expected to own an equivalent catalogue of normalized codes.
 */
const catalog = {
  // safety
  aeb: { en: 'Autonomous emergency braking', he: 'בלימת חירום אוטונומית' },
  airbags_curtain: { en: 'Curtain airbags', he: 'כריות אוויר וילון' },
  knee_airbag: { en: "Driver's knee airbag", he: 'כרית אוויר לברכי הנהג' },
  center_airbag: { en: 'Front centre airbag', he: 'כרית אוויר מרכזית' },
  esc: { en: 'Electronic stability control', he: 'בקרת יציבות' },
  tpms: { en: 'Tyre pressure monitoring', he: 'ניטור לחץ אוויר בצמיגים' },
  // driver assistance
  lane_keep: { en: 'Lane keeping assist', he: 'סיוע לשמירה על נתיב' },
  adaptive_cruise: { en: 'Adaptive cruise control', he: 'בקרת שיוט אדפטיבית' },
  blind_spot: { en: 'Blind spot monitoring', he: 'ניטור שטחים מתים' },
  rear_cross_traffic: { en: 'Rear cross-traffic alert', he: 'התרעת תנועה חוצה מאחור' },
  camera_360: { en: '360° camera', he: 'מצלמת 360°' },
  rear_camera: { en: 'Rear-view camera', he: 'מצלמה אחורית' },
  parking_sensors: { en: 'Front & rear parking sensors', he: 'חיישני חניה קדמיים ואחוריים' },
  driver_monitoring: { en: 'Driver attention monitoring', he: 'ניטור ערנות נהג' },
  traffic_sign: { en: 'Traffic sign recognition', he: 'זיהוי תמרורים' },
  park_assist: { en: 'Automated parking assist', he: 'מערכת חניה אוטומטית' },
  // infotainment
  screen_8: { en: '8" touchscreen', he: 'מסך מגע 8"' },
  screen_10: { en: '10"+ touchscreen', he: 'מסך מגע 10" ומעלה' },
  screen_12: { en: '12"+ touchscreen', he: 'מסך מגע 12" ומעלה' },
  digital_cluster: { en: 'Digital instrument cluster', he: 'לוח מחוונים דיגיטלי' },
  hud: { en: 'Head-up display', he: 'תצוגה עילית' },
  premium_audio: { en: 'Premium audio system', he: 'מערכת שמע פרימיום' },
  // connectivity
  carplay: { en: 'Apple CarPlay & Android Auto', he: 'Apple CarPlay ו-Android Auto' },
  wireless_carplay: { en: 'Wireless CarPlay & Android Auto', he: 'CarPlay ו-Android Auto אלחוטי' },
  wireless_charging: { en: 'Wireless phone charging', he: 'טעינה אלחוטית לטלפון' },
  connected_app: { en: 'Connected-car app', he: 'אפליקציית רכב מחובר' },
  ota: { en: 'Over-the-air updates', he: 'עדכוני תוכנה מרחוק' },
  // comfort
  dual_climate: { en: 'Dual-zone climate control', he: 'מיזוג אוויר מפוצל' },
  keyless: { en: 'Keyless entry & start', he: 'כניסה והתנעה ללא מפתח' },
  heated_seats: { en: 'Heated front seats', he: 'מושבים קדמיים מחוממים' },
  ventilated_seats: { en: 'Ventilated front seats', he: 'מושבים קדמיים מאווררים' },
  power_seat: { en: 'Power-adjustable driver seat', he: 'מושב נהג חשמלי' },
  leather: { en: 'Leather upholstery', he: 'ריפוד עור' },
  sunroof: { en: 'Panoramic sunroof', he: 'גג פנורמי' },
  power_tailgate: { en: 'Power tailgate', he: 'דלת תא מטען חשמלית' },
  heat_pump: { en: 'Heat pump', he: 'משאבת חום' },
  v2l: { en: 'Vehicle-to-load (V2L)', he: 'הזנת מכשירים חיצוניים (V2L)' },
} as const

export type EquipmentCode = keyof typeof catalog

export type EquipmentCodes = Partial<Record<EquipmentCategory, EquipmentCode[]>>

export function toEquipmentItems(codes: EquipmentCode[]): EquipmentItem[] {
  return codes.map((code) => ({ code, label: catalog[code] }))
}
