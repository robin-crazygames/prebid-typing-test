import type { PrebidJS } from 'prebid.js/types.d.ts';

function configureIdProvider(pbjs: PrebidJS){
  pbjs.setConfig({
    userSync: {
        userIds: [{
            name: 'sharedId',
            params: {
                foo: 'this should be an error, as foo is not a valid property',
                create: 'this should be an error, because it is not a boolean',
                inserter: 'after using the wrong type for create, VSCode also stops suggesting valid properties'
            }
        }]
    }
  })
}