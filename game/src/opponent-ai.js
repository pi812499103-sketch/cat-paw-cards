// The cream-cat keeper's brain: one telegraphed intent per turn.
function pickIntent(state) {
  const r = Math.random();
  if (state.chp < 30 && r < .35)
    return { t:'heal', v:8, txt:'🍮 想偷吃布丁回血', txte:'🍮 Sneaking pudding to heal' };
  if (r < .45) return { t:'attack', v:10 + Math.floor(Math.random() * 6), txt:'🐾 准备拍你', txte:'🐾 About to swat you' };
  if (r < .70) return { t:'charge', v:20, txt:'😼 蓄力重拍', txte:'😼 Charging a heavy swat' };
  if (r < .88) return { t:'heal', v:8, txt:'🍮 想偷吃布丁回血', txte:'🍮 Sneaking pudding to heal' };
  return { t:'steal', v:1, txt:'🐟 盯上了你的小鱼干', txte:'🐟 Eyeing your fish' };
}
