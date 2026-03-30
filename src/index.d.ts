import * as React from 'react';

export interface FeedbackOverlayProps {
  /** Whether the overlay is active. Defaults to true. */
  enabled?: boolean;
}

export declare function FeedbackOverlay(
  props: FeedbackOverlayProps
): React.ReactElement | null;
