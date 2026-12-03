import { KeykeeperBrand } from './KeykeeperBrand'
import { SearchBox } from './SearchBox'
import type { HistoricalFeature } from '../data/schema'
import type { Messages } from '../i18n/messages'

interface HeaderProps {
  features: readonly HistoricalFeature[]
  onSelectFeature: (featureId: string) => void
  onOpenInfo: () => void
  onToggleLocale: () => void
  text: Messages
}

export function Header({ features, onSelectFeature, onOpenInfo, onToggleLocale, text }: HeaderProps) {
  return (
    <header className="site-header">
      <KeykeeperBrand locale={text.locale} />

      <div className="header-actions">
        <SearchBox features={features} onSelectFeature={onSelectFeature} text={text} />

        <button
          className="text-button language-button"
          type="button"
          aria-label={text.languageLabel}
          onClick={onToggleLocale}
        >
          {text.language}
        </button>

        <button
          className="text-button"
          type="button"
          aria-label={text.about}
          onClick={onOpenInfo}
        >
          <span className="about-label--desktop">{text.about}</span>
          <span className="about-label--mobile">{text.aboutShort}</span>
        </button>
      </div>
    </header>
  )
}
