export function cloudPresentation(cloud){
 if(cloud.conflict)return {kind:'attention',label:'Review edits',detail:'Your edits need a review',message:'Changes from another device overlap with this browser. Review them before syncing.'};
 if(cloud.error)return {kind:'offline',label:'Sync paused',detail:'Saved on this device · sync paused',message:'Your local copy is safe. Check your connection, then reconnect. If your sign-in expired, reload Daylight and sign in again.'};
 if(!cloud.ready)return {kind:'connecting',label:'Connecting',detail:'Connecting to your space',message:'Checking your private planner through your ChatGPT sign-in.'};
 if(cloud.dirty||cloud.saving)return {kind:'saving',label:'Saving',detail:'Saving your changes',message:'Your changes are saved locally while Daylight sends them to your private cloud space.'};
 return {kind:'synced',label:'Synced',detail:'Cloud connected',message:'Your latest changes are saved to your private planner. Use the same ChatGPT account to access them on another device.'};
}
