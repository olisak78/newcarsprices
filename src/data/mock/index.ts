// MOCK DATA ENTRY POINT
//
// Only the mock service implementations (src/services/<domain>/mock*.ts) may import from this folder.
// UI code must obtain data through the service layer so mocks can be swapped for the real API.
export { mockManufacturers } from './manufacturers'
export { mockVehicleModels, mockPriceHistory } from './vehicles'
export { mockCollectionLogs, mockCollectionStatuses, mockNotifications } from './monitoring'
export { MOCK_NOTE } from './builders'
