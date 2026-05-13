import type { AdUnitDefinition } from 'prebid.js/types.d.ts';


type MediaTypes = AdUnitDefinition['mediaTypes']



const mediaTypes: MediaTypes = {
    video: {
        context: 'instream',
        mimes: []
    }
}
console.log(mediaTypes);