'use client';

import { Component, type ReactNode } from 'react';

/**
 * The 3D scene is decoration: every word on the page is real DOM. If WebGL is
 * unavailable or the context is lost, render nothing rather than take the page
 * down with it.
 */
export class CanvasBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
