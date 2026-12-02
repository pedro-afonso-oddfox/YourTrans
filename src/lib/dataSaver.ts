// Poupar dados móveis. Guardado fora do cofre (como o nome discreto): não diz nada sobre a pessoa
// e tem de ser lido antes de a app abrir o cofre, por exemplo pelo cliente da API.
// "auto" segue o telemóvel: liga-se quando a poupança de dados do sistema está ativa
// ou a ligação é muito lenta.

export type DataSaverMode = 'auto' | 'on' | 'off'
const KEY = 'dataSaver'

interface NetInfo { saveData?: boolean; effectiveType?: string }

export function dataSaverMode(): DataSaverMode {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'on' || v === 'off' ? v : 'auto'
  } catch { return 'auto' }
}

export function setDataSaverMode(m: DataSaverMode) {
  try { if (m === 'auto') localStorage.removeItem(KEY); else localStorage.setItem(KEY, m) } catch { /* sem armazenamento */ }
}

/** O sistema pediu para poupar dados (Android "Poupança de dados", Chrome "Lite") ou a rede é 2G. */
export function systemWantsSaving(): boolean {
  const c = (typeof navigator !== 'undefined' ? (navigator as Navigator & { connection?: NetInfo }).connection : undefined)
  return Boolean(c?.saveData) || c?.effectiveType === 'slow-2g' || c?.effectiveType === '2g'
}

export function savingData(): boolean {
  const m = dataSaverMode()
  return m === 'on' || (m === 'auto' && systemWantsSaving())
}
