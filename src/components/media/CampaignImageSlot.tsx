import campaignAssetManifest from '../../data/campaign-assets.json';
import './CampaignImageSlot.css';

type CampaignCollection = 'campaign' | 'monolith' | 'lumen' | 'strata' | 'atelier';

interface CampaignAsset {
  key: string;
  collection: CampaignCollection;
  label: string;
  alt: string;
  aspectRatio: string;
  path: string;
  imageSrc: string | null;
  status: 'reserved' | 'ready';
}

const CAMPAIGN_ASSETS = campaignAssetManifest as CampaignAsset[];
const CAMPAIGN_ASSET_BY_KEY = new Map(CAMPAIGN_ASSETS.map((asset) => [asset.key, asset]));

interface CampaignImageSlotProps {
  assetKey: string;
  className?: string;
  priority?: boolean;
}

export function CampaignImageSlot({
  assetKey,
  className = '',
  priority = false,
}: CampaignImageSlotProps) {
  const asset = CAMPAIGN_ASSET_BY_KEY.get(assetKey);

  if (!asset) {
    return (
      <div
        className={['campaign-slot campaign-slot--unknown', className].filter(Boolean).join(' ')}
        role="img"
        aria-label={`Unregistered SOLUN campaign image slot: ${assetKey}`}
        data-image-slot="unknown"
        data-asset-key={assetKey}
        data-status="unregistered"
      >
        <span>UNREGISTERED IMAGE SLOT</span>
        <code>{assetKey}</code>
      </div>
    );
  }

  const isReady = asset.status === 'ready' && Boolean(asset.imageSrc);

  return (
    <figure
      className={[
        'campaign-slot',
        `campaign-slot--${asset.collection}`,
        isReady ? 'campaign-slot--ready' : 'campaign-slot--reserved',
        className,
      ].filter(Boolean).join(' ')}
      style={{ aspectRatio: asset.aspectRatio.replace(/\s/g, '') }}
      role="group"
      aria-label={asset.alt}
      data-image-slot={asset.key}
      data-asset-key={asset.key}
      data-status={isReady ? 'ready' : 'reserved'}
    >
      {isReady ? (
        <img
          className="campaign-slot__image"
          src={asset.imageSrc ?? undefined}
          alt={asset.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      ) : (
        <div className="campaign-slot__placeholder" aria-hidden="true">
          <span className="campaign-slot__index">SOLUN / VISUAL ARCHIVE</span>
          <span className="campaign-slot__mark">
            <span className="campaign-slot__mark-inner" />
          </span>
          <span className="campaign-slot__meta">
            <span className="campaign-slot__status">IMAGE RESERVED</span>
            <span className="campaign-slot__label">{asset.label}</span>
            <span className="campaign-slot__ratio">{asset.aspectRatio.replace(/\s/g, '')} · {asset.path}</span>
          </span>
        </div>
      )}
      <figcaption className="sr-only">{asset.alt}</figcaption>
    </figure>
  );
}
