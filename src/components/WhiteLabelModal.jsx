import { RotateCcw, Upload } from 'lucide-react';
import { WHITE_LABEL_THEMES } from '../data/programs';

export function WhiteLabelPanel({
  brandConfig,
  onChangeBrand,
  onReset,
}) {
  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChangeBrand({ ...brandConfig, logoUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div>
      <p className="detail-text" style={{ marginBottom: 12 }}>
        Customize logos, color themes, and copy to preview this turnkey training
        app under any client brand.
      </p>

      <div className="form-group">
        <label className="form-label" htmlFor="wl-top">
          Brand Kicker
        </label>
        <input
          id="wl-top"
          type="text"
          className="form-control"
          value={brandConfig.brandTop}
          onChange={(e) =>
            onChangeBrand({ ...brandConfig, brandTop: e.target.value })
          }
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="wl-bottom">
          Brand Name
        </label>
        <input
          id="wl-bottom"
          type="text"
          className="form-control"
          value={brandConfig.brandBottom}
          onChange={(e) =>
            onChangeBrand({ ...brandConfig, brandBottom: e.target.value })
          }
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="wl-hero">
          Hero Headline
        </label>
        <input
          id="wl-hero"
          type="text"
          className="form-control"
          value={brandConfig.heroHeadline}
          onChange={(e) =>
            onChangeBrand({ ...brandConfig, heroHeadline: e.target.value })
          }
        />
      </div>

      <div className="form-label" style={{ marginBottom: 6 }}>
        Color Theme
      </div>
      <div className="theme-swatch-grid">
        {WHITE_LABEL_THEMES.map((theme) => (
          <button
            key={theme.id}
            type="button"
            className={`theme-swatch ${
              brandConfig.themeId === theme.id ? 'active' : ''
            }`}
            onClick={() =>
              onChangeBrand({ ...brandConfig, themeId: theme.id })
            }
          >
            <span className="swatch-dots">
              <span
                className="swatch-dot"
                style={{ background: theme.navy }}
              />
              <span
                className="swatch-dot"
                style={{ background: theme.gold }}
              />
            </span>
            <span>{theme.name.split(' (')[0]}</span>
          </button>
        ))}
      </div>

      <div className="action-stack">
        <label className="btn btn-outline" style={{ cursor: 'pointer' }}>
          <Upload size={15} />
          <span>Upload Custom Logo</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleLogoUpload}
            style={{ display: 'none' }}
          />
        </label>

        <button type="button" className="btn btn-navy" onClick={onReset}>
          <RotateCcw size={15} />
          <span>Reset to You&apos;ve Got Class</span>
        </button>
      </div>
    </div>
  );
}
