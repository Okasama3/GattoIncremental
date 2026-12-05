// Transient UI state; deliberately excluded from all save formats.
export const achievementNoticeMs=5000;
export function enqueueAchievements(queue:readonly string[],before:readonly string[],after:readonly string[]):string[]{
 if(before===after)return queue as string[];
 const earned=after.filter(id=>!before.includes(id)&&!queue.includes(id));
 return earned.length?[...queue,...earned]:queue as string[];
}
export function dismissAchievement(queue:string[],id:string):string[]{return queue[0]===id?queue.slice(1):queue;}
