<!-- Primary authenticated navigation with grouped modules and role-aware links. -->
<script setup lang="ts">
/**
 * Application sidebar navigation component.
 * Renders grouped navigation with collapsible sections for the main app areas.
 * On mobile, behaves as a slide-out drawer controlled by the `open` prop.
 */
import { computed, reactive } from 'vue'
import type { Component } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/stores/auth'
import {
  AccountIcon,
  BellIcon,
  BevillingIcon,
  BlockedIcon,
  BuildingIcon,
  ChecklistsIcon,
  ChevronDownIcon,
  DashboardIcon,
  DocumentIcon,
  FoodManagementIcon,
  HistoryIcon,
  IngredientsIcon,
  LockIcon,
  OperationsIcon,
  PackageIcon,
  RoutinesIcon,
  SearchIcon,
  SettingsIcon,
  SuperAdminIcon,
  TemperatureIcon,
  TrainingIcon,
  UserIcon,
  UsersIcon,
  WarningIcon,
} from '@/components/icons/sidebarIcons'

defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()
const route = useRoute()
const auth = useAuthStore()
const { t } = useI18n()

type NavItem = {
  to: string
  label: string
  icon: Component
}

type NavGroup = {
  key: string
  label: string
  icon: Component
  items: NavItem[]
}

const dashboardItem: NavItem = {
  to: '/app',
  label: 'Dashboard',
  icon: DashboardIcon,
}

const navGroups: NavGroup[] = [
  {
    key: 'operations',
    label: 'Operations',
    icon: OperationsIcon,
    items: [
      { to: '/app/routines', label: 'Routines', icon: RoutinesIcon },
      { to: '/app/checklists', label: 'Checklists', icon: ChecklistsIcon },
      { to: '/app/checklists/history', label: 'History', icon: HistoryIcon },
      { to: '/app/temperature', label: 'Temperature', icon: TemperatureIcon },
    ],
  },
  {
    key: 'food',
    label: 'Food Management',
    icon: FoodManagementIcon,
    items: [
      { to: '/app/dishes', label: 'Dishes', icon: FoodManagementIcon },
      { to: '/app/ingredients', label: 'Ingredients', icon: IngredientsIcon },
      { to: '/app/allergen-sheet', label: 'Allergen Sheet', icon: DocumentIcon },
    ],
  },
  {
    key: 'incidents',
    label: 'Incidents & Follow-up',
    icon: WarningIcon,
    items: [
      { to: '/app/deviations', label: 'Deviations', icon: WarningIcon },
      { to: '/app/alcohol-incidents', label: 'Incidents', icon: BlockedIcon },
    ],
  },
  {
    key: 'supply',
    label: 'Supply Chain',
    icon: BuildingIcon,
    items: [
      { to: '/app/suppliers', label: 'Suppliers', icon: BuildingIcon },
      { to: '/app/deliveries', label: 'Deliveries', icon: PackageIcon },
      { to: '/app/traceability', label: 'Traceability', icon: SearchIcon },
    ],
  },
  {
    key: 'training',
    label: 'Training',
    icon: TrainingIcon,
    items: [
      { to: '/app/training', label: 'Training', icon: TrainingIcon },
      { to: '/app/training/my', label: 'My Training', icon: UserIcon },
    ],
  },
  {
    key: 'account',
    label: 'Account',
    icon: AccountIcon,
    items: [
      { to: '/app/notifications', label: 'Notifications', icon: BellIcon },
      { to: '/app/settings', label: 'Settings', icon: SettingsIcon },
    ],
  },
]

const superAdminNavItems: NavItem[] = [
  { to: '/app/superadmin', label: 'Superadmin', icon: SuperAdminIcon },
]

const standaloneItems: NavItem[] = [
  { to: '/app/bevilling', label: 'Bevilling', icon: BevillingIcon },
]

function isActive(to: string) {
  if (to === '/app') return route.path === '/app'
  return route.path.startsWith(to)
}

function isGroupActive(items: NavItem[]) {
  return items.some((item) => isActive(item.to))
}

const groupState = reactive<Record<string, boolean>>(
  Object.fromEntries(
    navGroups.map((group) => [group.key, isGroupActive(group.items)]),
  ),
)

const visibleNavGroups = computed(() => (auth.isSuperAdmin ? [] : navGroups))

function toggleGroup(key: string) {
  groupState[key] = !groupState[key]
}

function handleNavClick() {
  emit('close')
}
</script>

<template>
  <div class="sidebar-overlay" :class="{ visible: open }" @click="emit('close')" />
  <aside class="sidebar" :class="{ open }">
    <div class="sidebar-header">
      <h1 class="logo">CheckMate</h1>
      <span class="org-name">{{ auth.isSuperAdmin ? t('Platform Access') : auth.user?.organizationName || t('No organization') }}</span>
    </div>
    <nav class="sidebar-nav" role="navigation" :aria-label="t('Primary navigation')">
      <router-link
        v-if="!auth.isSuperAdmin"
        :to="dashboardItem.to"
        class="nav-item"
        :class="{ active: isActive(dashboardItem.to) }"
        @click="handleNavClick"
      >
        <component :is="dashboardItem.icon" class="nav-icon" />
        <span>{{ t(dashboardItem.label) }}</span>
      </router-link>

      <router-link
        v-for="item in auth.isSuperAdmin ? superAdminNavItems : []"
        :key="item.to"
        :to="item.to"
        class="nav-item"
        :class="{ active: isActive(item.to) }"
        @click="handleNavClick"
      >
        <component :is="item.icon" class="nav-icon" />
        <span>{{ t(item.label) }}</span>
      </router-link>

      <section
        v-for="group in visibleNavGroups"
        :key="group.key"
        class="nav-group"
      >
        <button
          type="button"
          class="nav-group-toggle"
          :class="{ active: isGroupActive(group.items) }"
          :aria-expanded="groupState[group.key] ? 'true' : 'false'"
          :aria-controls="`sidebar-group-${group.key}`"
          @click="toggleGroup(group.key)"
        >
          <span class="nav-group-main">
            <component :is="group.icon" class="nav-icon" />
            <span>{{ t(group.label) }}</span>
          </span>
          <ChevronDownIcon class="nav-group-chevron" :class="{ open: groupState[group.key] }" />
        </button>

        <div
          v-if="groupState[group.key]"
          :id="`sidebar-group-${group.key}`"
          class="nav-subitems"
        >
          <router-link
            v-for="item in group.items"
            :key="item.to"
            :to="item.to"
            class="nav-subitem"
            :class="{ active: isActive(item.to) }"
            @click="handleNavClick"
          >
            <component :is="item.icon" class="nav-subicon" />
            <span>{{ t(item.label) }}</span>
          </router-link>
        </div>
      </section>

      <router-link
        v-for="item in auth.isSuperAdmin ? [] : standaloneItems"
        :key="item.to"
        :to="item.to"
        class="nav-item"
        :class="{ active: isActive(item.to) }"
        @click="handleNavClick"
      >
        <component :is="item.icon" class="nav-icon" />
        <span>{{ t(item.label) }}</span>
      </router-link>

      <div v-if="!auth.isSuperAdmin && auth.hasManageAccess" class="nav-divider" />

      <router-link
        v-if="!auth.isSuperAdmin && auth.isAdmin"
        to="/app/admin"
        class="nav-item"
        :class="{ active: route.path === '/app/admin' }"
        @click="handleNavClick"
      >
        <LockIcon class="nav-icon" />
        <span>{{ t('Admin Panel') }}</span>
      </router-link>

      <router-link
        v-if="!auth.isSuperAdmin && auth.hasManageAccess"
        to="/app/admin/users"
        class="nav-item"
        :class="{ active: route.path === '/app/admin/users' }"
        @click="handleNavClick"
      >
        <UsersIcon class="nav-icon" />
        <span>{{ t('User Management') }}</span>
      </router-link>
    </nav>
  </aside>
</template>

<style scoped>
.sidebar-overlay {
  display: none;
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 19;
}

.sidebar-overlay.visible {
  display: block;
}

.sidebar {
  width: 264px;
  background: var(--bg);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  height: 100vh;
  position: sticky;
  top: 0;
}

.sidebar-header {
  padding: 20px;
  border-bottom: 1px solid var(--border);
}

.logo {
  font-size: 20px;
  margin: 0 0 4px;
  letter-spacing: -0.5px;
}

.org-name {
  font-size: 13px;
  color: var(--text);
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  padding: 8px;
  gap: 2px;
  overflow-y: auto;
  flex: 1;
}

.nav-item,
.nav-subitem {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text);
  text-decoration: none;
  transition: background 0.15s, color 0.15s;
}

.nav-icon {
  width: 20px;
  height: 20px;
  flex: 0 0 20px;
}

.nav-subicon {
  width: 18px;
  height: 18px;
  flex: 0 0 18px;
}

.nav-item {
  padding: 10px 12px;
  border-radius: 6px;
  font-size: 14px;
}

.nav-subitem {
  padding: 8px 12px;
  border-radius: 6px;
  font-size: 13px;
}

.nav-item:hover,
.nav-subitem:hover {
  background: var(--accent-bg);
  color: var(--text-h);
}

.nav-item.active,
.nav-subitem.active {
  background: var(--accent-bg);
  color: var(--accent);
  font-weight: 500;
}

.nav-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.nav-group-toggle {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 10px 12px;
  border: none;
  border-radius: 6px;
  background: none;
  color: var(--text);
  font: inherit;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
}

.nav-group-toggle:hover {
  background: var(--accent-bg);
  color: var(--text-h);
}

.nav-group-toggle.active {
  background: color-mix(in srgb, var(--accent-bg) 65%, transparent);
  color: var(--text-h);
}

.nav-group-main {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
}

.nav-group-main span:last-child {
  line-height: 1.2;
}

.nav-group-chevron {
  width: 16px;
  height: 16px;
  flex: 0 0 16px;
  transition: transform 0.18s ease;
}

.nav-group-chevron.open {
  transform: rotate(180deg);
}

.nav-subitems {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-left: 22px;
  padding-left: 14px;
  border-left: 1px solid var(--border);
}

.nav-divider {
  height: 1px;
  background: var(--border);
  margin: 6px 12px;
}

@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    left: 0;
    top: 0;
    z-index: 20;
    transform: translateX(-100%);
    transition: transform 0.2s ease;
  }

  .sidebar.open {
    transform: translateX(0);
  }
}
</style>
