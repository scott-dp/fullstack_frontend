import { defineComponent, h } from 'vue'
// These icons i fetched from https://heroicons.com/
const baseSvgProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': '1.5',
  'stroke-linecap': 'round',
  'stroke-linejoin': 'round',
  'aria-hidden': 'true',
}

function createIcon(name: string, path: string, strokeWidth = '1.5') {
  return defineComponent({
    name,
    setup() {
      return () =>
        h(
          'svg',
          { ...baseSvgProps, 'stroke-width': strokeWidth, width: '1em', height: '1em' },
          [h('path', { d: path })],
        )
    },
  })
}

export const DashboardIcon = createIcon(
  'DashboardIcon',
  'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1',
)
export const OperationsIcon = createIcon('OperationsIcon', 'M4 6h16M4 12h16M4 18h16')
export const RoutinesIcon = createIcon('RoutinesIcon', 'M4 6h16M4 10h16M4 14h16M4 18h16')
export const ChecklistsIcon = createIcon(
  'ChecklistsIcon',
  'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
)
export const HistoryIcon = createIcon('HistoryIcon', 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z')
export const TemperatureIcon = createIcon(
  'TemperatureIcon',
  'M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z',
)
export const FoodManagementIcon = createIcon(
  'FoodManagementIcon',
  'M12 3l1.912 5.813h6.11l-4.944 3.59 1.89 5.817L12 14.63l-4.968 3.59 1.89-5.817-4.944-3.59h6.11L12 3',
)
export const IngredientsIcon = createIcon(
  'IngredientsIcon',
  'M11 3a1 1 0 011 1v7.586l2.293-2.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4A1 1 0 017.707 9.293L10 11.586V4a1 1 0 011-1zM5 19a2 2 0 002 2h8a2 2 0 002-2v-1H5v1z',
)
export const DocumentIcon = createIcon(
  'DocumentIcon',
  'M9 12h6m-6 4h6M7 4h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2z',
)
export const WarningIcon = createIcon(
  'WarningIcon',
  'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z',
)
export const BlockedIcon = createIcon(
  'BlockedIcon',
  'M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636',
)
export const BuildingIcon = createIcon(
  'BuildingIcon',
  'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4',
)
export const PackageIcon = createIcon('PackageIcon', 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4')
export const SearchIcon = createIcon('SearchIcon', 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z')
export const TrainingIcon = createIcon(
  'TrainingIcon',
  'M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z',
)
export const UserIcon = createIcon('UserIcon', 'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z')
export const AccountIcon = createIcon('AccountIcon', 'M12 12a5 5 0 100-10 5 5 0 000 10zm-7 9a7 7 0 0114 0')
export const BellIcon = createIcon(
  'BellIcon',
  'M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9',
)
export const SettingsIcon = createIcon(
  'SettingsIcon',
  'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z',
)
export const SuperAdminIcon = createIcon(
  'SuperAdminIcon',
  'M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7l7-4zm0 6a2 2 0 100 4 2 2 0 000-4zm0-2v1m0 6v1',
)
export const BevillingIcon = createIcon(
  'BevillingIcon',
  'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
)
export const LockIcon = createIcon(
  'LockIcon',
  'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
)
export const UsersIcon = createIcon(
  'UsersIcon',
  'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100 8 4 4 0 000-8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
)
export const ChevronDownIcon = createIcon('ChevronDownIcon', 'm6 9 6 6 6-6', '1.8')
