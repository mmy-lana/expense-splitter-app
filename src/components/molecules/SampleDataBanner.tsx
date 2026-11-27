import type { FC } from 'react';
import { Alert, Typography } from 'antd';
import { SAMPLE_LEDGER_NAMES } from '../../services/seedDataset';
import { typography } from '../../theme';

/**
 * Explicit disclosure that the bundled starter ledgers are sample content.
 *
 * The audit noted (INFO-002) that the demo ledgers and people were presented as
 * starter content without an explicit in-app banner. This banner names every
 * sample ledger — sourced from `SAMPLE_LEDGER_NAMES`, the same constant that
 * seeds them — and states plainly that the people and expenses are fictional,
 * so no one mistakes demo rows for real finances.
 *
 * Rendered persistently above the page content by `ResponsiveAppShell`; it is
 * informational, not dismissible, so the disclosure is always visible.
 */

const SAMPLE_NAME_LIST = [
  SAMPLE_LEDGER_NAMES.APARTMENT,
  SAMPLE_LEDGER_NAMES.KYOTO,
  SAMPLE_LEDGER_NAMES.CABIN,
];

const SAMPLE_NAMES_TEXT = `${SAMPLE_NAME_LIST.slice(0, -1).join(', ')} and ${
  SAMPLE_NAME_LIST[SAMPLE_NAME_LIST.length - 1]
}`;

export const SampleDataBanner: FC = () => (
  <Alert
    type="info"
    banner
    showIcon
    data-testid="sample-ledgers-banner"
    style={{ borderRadius: 8 }}
    message={
      <Typography.Text strong style={{ fontSize: typography.sizes.body }}>
        Sample ledgers
      </Typography.Text>
    }
    description={
      <Typography.Text style={{ fontSize: typography.sizes.small, display: 'block' }}>
        MintSplit starts you off with three sample ledgers — {SAMPLE_NAMES_TEXT} — with fictional
        people and invented expenses so you can explore the app. This is demo content only, not
        real finances: delete the samples any time and add your own. Everything stays on this
        device.
      </Typography.Text>
    }
  />
);

export default SampleDataBanner;
