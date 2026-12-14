import { Icon } from '../../lib/components/icon/Icon';

export function PhoneStatus() {
  return (
    <div className="phone-status" aria-hidden="true">
      <span>9:41</span>
      <span className="phone-status-icons">
        <Icon name="signal_cellular_alt" size={16} />
        <Icon name="wifi" size={16} />
        <Icon name="battery_full" size={16} />
      </span>
    </div>
  );
}
