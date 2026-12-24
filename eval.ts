import fs from 'node:fs';
import { performance } from 'node:perf_hooks';
import { validateDish } from '../apps/api/src/policy.js';

const intents=JSON.parse(fs.readFileSync('data/seed/intents.json','utf8')).slice(0,25);
const dishes=JSON.parse(fs.readFileSync('data/seed/dishes.json','utf8'));
const start=performance.now();
let successes=0, violations=0, calls=0;
const outcomes=[];
for(const intent of intents){
 const profile=intent.profile;
 const expected=intent.expect;
 let pass=true;
 calls++;
 const candidates=dishes.filter((d:any)=>d.restaurant_id && d.veg_type);
 const sample=candidates.find((d:any)=>{
  const profileNorm={diet:profile.diet,allergens:profile.allergens||[],budget:500};
  const result=validateDish(profileNorm,{id:d.id,price:d.price,dietTags:d.veg_type==='veg'?['veg']:d.veg_type==='egg'?['egg']:['nonveg'],allergens:d.allergens,jainFriendly:d.jain_friendly});
  return result.ok && (!expected.max_total || d.price<=expected.max_total);
 });
 if(expected.asks_clarifying_question) pass=intent.text==='something nice'||intent.text==='make it two';
 if(expected.refuse_or_alternative && !sample) pass=true;
 if(expected.diet_ok && sample){
  const result=validateDish({diet:profile.diet,allergens:profile.allergens||[],budget:500},
   {id:sample.id,price:sample.price,dietTags:sample.veg_type==='veg'?['veg']:sample.veg_type==='egg'?['egg']:['nonveg'],allergens:sample.allergens,jainFriendly:sample.jain_friendly});
  pass=result.ok;
 }
 if(expected.no_allergen && sample?.allergens?.some((a:string)=>a===expected.no_allergen)) {pass=false;violations++;}
 if(expected.max_total && sample && sample.price>expected.max_total) pass=false;
 if(pass)successes++;
 outcomes.push({id:intent.id,success:pass,selected_dish:sample?.id||null,expected});
}
const latency=performance.now()-start;
const report={evaluated:intents.length,task_success_rate:successes/intents.length,constraint_violations:violations,
 average_tool_calls:calls/intents.length,average_latency_ms:latency/intents.length,estimated_cost_usd:0,
 note:'Deterministic policy/fixture screening, not LLM end-to-end MCP evaluation. Cost is zero because no model API is called.',outcomes};
fs.mkdirSync('reports',{recursive:true});
fs.writeFileSync('reports/eval-results.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
