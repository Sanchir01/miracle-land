import type { IconName } from '../components/ui/Icon.tsx'
import type { Platform } from './types.ts'

export const platformInfo: Record<Platform, { name: string; icon: IconName; fileKind: string; cta: string; heroCta: string }> = {
  android: { name: 'Android', icon: 'android', fileKind: 'APK', cta: 'Download APK', heroCta: 'Скачать для Android' },
  windows: { name: 'Windows', icon: 'windows', fileKind: 'Установщик', cta: 'Download for Windows', heroCta: 'Скачать для Windows' },
}
