import type { PrebidJS } from 'prebid.js/types.d.ts';

function foo(prebid: PrebidJS): void {
    const ids = prebid.getUserIdsAsEids();
}
