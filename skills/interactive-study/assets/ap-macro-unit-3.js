// Original practice for the AP Macroeconomics Unit 3 framework.
course = (() => {
  const topics=[],steps={};
  let topic,prev;
  const directions=['AD left','AD right','SRAS left','SRAS right','LRAS left','LRAS right'];
  const model=(d=0,s=0,l=0)=>({d,s,l,y:100+(d+s)/2,p:100+(d-s)/2,f:100+l});
  const describe=g=>'Real GDP '+g.y+', price level '+g.p+', potential GDP '+g.f+'.';
  const graph=(...args)=>{const g=model(...args);return {...g,description:describe(g)}};
  const shift=(answer,d=0,s=0,l=0)=>({type:'shift',options:directions,answer,graph:graph(d,s,l)});
  const choice=(options,index,image)=>({type:'choice',options,answer:options[index],graph:image});
  const number=(answer,unit)=>({type:'number',answer,unit});
  const order=(options,ids)=>({type:'order',options,answer:ids.map(i=>options[i])});
  function unit(name){
    topic={num:'3.'+(topics.length+1),name,ids:[]};
    topics.push(topic);
  }
  function ask(label,scene,prompt,task,hint,why,coach,errors=[]) {
    const id=topic.num+'.'+(topic.ids.length+1);
    const misses=errors.map(([answer,feedback])=>({answer,feedback}));
    steps[id]={label,scene,prompt,...task,hint,why,coach,misses};
    topic.ids.push(id);
    if (prev) steps[prev].next=id;
    prev=id;
  }
  unit('Aggregate demand');
  ask('A wave of optimism',
    ['Families across the country feel more secure about their jobs. They plan to spend more on goods and services at every price level.',
     'Families across the country feel more secure about their jobs. They plan to buy more consoles, games and other goods at every price level.',
     'Families across the country feel more secure about their jobs. They plan to spend more on tickets, sports gear and other goods at every price level.'],
    'Which curve shifts, and in which direction?',shift('AD right'),
    'Hold the price level fixed. Would buyers want more or less real output?',
    'Consumption rises at each price level. That shifts aggregate demand (AD) right. With short-run supply unchanged, both real GDP and the price level rise.',
    ['Whose plans changed first?','Households buying things','Firms producing things','Households are buyers. Their spending is consumption, one part of AD.']);
  ask('A price change or a shift?',
    'The overall price level falls. Household cash balances have the same dollar value as before. Everything else stays fixed.',
    'Through the real wealth effect, what happens on the AD graph?',
    choice(['AD shifts right','Move down and right along AD','Move up and left along AD','AD shifts left'],1),
    'The price level is on the vertical axis. A change in that variable moves a point on the existing curve.',
    'The same cash now buys more. Consumption and the quantity of real GDP demanded rise as the price level falls. That is a move down and right along AD. A shift requires a change in spending at the same price level.',
    ['Can the same cash buy more or less now?','More','Less','Lower prices raise the purchasing power of a fixed cash balance.'],
    [['AD shifts right','You got the increase in quantity. Check whether anything changed at a fixed price level.'],
     ['Move up and left along AD','You kept AD fixed. Follow a fall on the vertical price axis.']]);
  ask('Why does AD slope down?',
    'Trace the interest rate effect of a higher price level. Assume a fixed nominal money supply.',
    'Build the chain in order, beginning with the price level.',
    order(['Interest-sensitive spending falls','The price level rises','Nominal interest rates rise','People need more money for transactions'],[1,3,2,0]),
    'At higher prices, people need more dollars to buy the same bundle. What happens when money demand rises?',
    'More dollars are needed for transactions. Higher money demand raises interest rates, discouraging investment and some consumption. A higher price level can also reduce real wealth. With flexible exchange rates, higher domestic rates can attract funds, strengthen the currency and lower net exports.',
    ['With the same bundle at higher prices, what happens to the demand for money?','It rises','It falls','Paying for the same purchases takes more dollars.']);
  ask('Orders from abroad',
    ['Foreign incomes rise. Overseas buyers place more orders for domestic products. Other spending stays fixed.',
     'Foreign incomes rise. Overseas buyers purchase more games made in this country. Other spending stays fixed.',
     'Foreign incomes rise. Overseas teams buy more sporting goods made in this country. Other spending stays fixed.'],
    'Which change belongs in aggregate demand?',
    choice(['Investment falls, shifting AD left','Net exports rise, shifting AD right','Government purchases rise, shifting AD right','Imports rise, shifting AD left'],1),
    'AD includes C + I + G + (X − M). Who made the goods, and who bought them?',
    'Residents sold more goods to people abroad. Exports (X) increase, so net exports (X − M) rise. Consumption, investment, government purchases and net exports together make up planned spending on domestic output.',
    ['From the producing country’s perspective, these sales are…','Exports','Imports','Goods and services sold abroad are exports.']);
  unit('Multipliers');
  ask('Follow the extra income',
    ['You and a friend each earn an extra $100 after tax. You each spend $80 and save the rest.',
     'You and a friend each earn an extra $100 after tax. You each spend $80 on games and save the rest.',
     'You and a friend each earn an extra $100 after tax. You each spend $80 on gear and save the rest.'],
    'Each tile is $10 of your extra $100. Mark the share you saved.',{type:'tiles',parts:10,answer:2},
    'Start with the whole $100. Subtract what you spent.',
    'You saved $20 out of $100. The marginal propensity to save (MPS) is 0.20. The marginal propensity to consume (MPC) is the extra consumption divided by extra disposable income, or 0.80. They add to 1.',
    ['Which amount was spent from each extra $100?','$80','$20','Spending is $80. The remaining dollars are saving.'],
    [[8,'You marked the share spent. Which parts of the $100 were left over?']]);
  ask('Spending in rounds',
    ['Firms buy $12 billion in new equipment. People spend 75% of every extra dollar of disposable income. Assume fixed prices, no taxes and no imports.',
     'Game studios buy $12 billion in new servers. People spend 75% of every extra dollar of disposable income. Assume fixed prices, no taxes and no imports.',
     'Teams buy $12 billion in newly built facilities. People spend 75% of every extra dollar of disposable income. Assume fixed prices, no taxes and no imports.'],
    'In the simple multiplier model, by how much could real GDP rise in total?',number(48,'billion dollars'),
    'Find MPS first. The spending multiplier is 1 ÷ MPS. Apply it to the initial purchase.',
    'MPS = 1 − 0.75 = 0.25. The spending multiplier is 1 ÷ 0.25 = 4. The total rise is $12 billion × 4 = $48 billion. The first rounds are 12, 9, 6.75 and so on.',
    ['If 75 cents of each extra dollar is spent, how much leaves each round as saving?','25 cents','75 cents','Saving is the fraction left after consumption. It controls how quickly the extra spending fades.'],
    [[4,'That is the multiplier. What dollar amount does it multiply?'],[9,'That is spending in the next round only. Include the original investment and all later rounds.'],[12,'You have the first purchase. Think about what happens when the sellers spend their new income.'],[16,'Check the denominator. Each round shrinks because of saving.']]);
  ask('A tax cut changes the first round',
    'Lump-sum taxes fall by $10 billion. MPC is 0.8. Use the simple fixed-price model with no imports or other offsets.',
    'What is the signed change in real GDP? Enter a positive number for a rise.',number(40,'billion dollars'),
    'Start with how much of the extra $10 billion households spend. Multiply that first round by 1 ÷ (1 − MPC).',
    'The tax multiplier is −MPC ÷ (1 − MPC) = −4. Taxes change by −$10 billion, so GDP changes by +$40 billion. Households spend $8 billion initially, and $8 billion × 5 gives the same answer.',
    ['Does a tax cut raise or lower disposable income?','Raise it','Lower it','People keep more of their income. They spend a fraction of the increase.'],
    [[50,'That treats the whole tax cut as an immediate purchase. Households save some.'],[-40,'Your magnitude fits. Check the sign of the tax change.'],[8,'You found the first round of consumption. Include subsequent rounds.'],[-4,'That is the tax multiplier. Apply it to the signed tax change.']]);

  unit('Short-run supply');
  ask('Costs hit producers',
    ['Energy prices jump across the economy. Producing each unit now costs more. Productive capacity and planned spending stay fixed.',
     'Electricity costs jump for server farms, studios and factories nationwide. Producing each unit now costs more. Capacity and planned spending stay fixed.',
     'Fuel costs jump for team buses, delivery trucks and factories nationwide. Producing each unit now costs more. Capacity and planned spending stay fixed.'],
    'Show the immediate shift on the graph.',shift('SRAS left'),
    'Focus on how much firms are willing to produce at a given selling price.',
    'Higher input costs reduce the quantity firms will supply at each price level. Short-run aggregate supply (SRAS) shifts left. Output falls while the price level rises.',
    ['Did the event directly change production costs or consumer spending plans?','Production costs','Spending plans','A change in costs affects the short-run supply decision.']);
  ask('Why a sticky wage matters',
    'Product prices rise unexpectedly while many nominal wages are locked in by contract. Firms can sell the extra output.',
    'Which short-run chain best explains the upward slope of SRAS?',
    choice(['Real labor cost rises and output falls','Real labor cost falls and output rises','All wages adjust immediately and output stays fixed','Productive capacity permanently increases'],1),
    'The real wage equals the nominal wage divided by the price level.',
    'When output prices rise faster than nominal wages, the real cost of labor falls. Firms expand output along SRAS. They hire more workers, so unemployment falls for a fixed labor force. Wages and other input prices can adjust later.',
    ['If pay stays at $20 an hour while prices rise, what happens to its purchasing power?','It falls','It rises','Each dollar of wages now buys less.']);
  ask('What if workers expect inflation?',
    'Workers negotiate higher nominal wages to cover higher expected inflation. Productivity and potential output are unchanged.',
    'What happens to the economy’s short-run supply schedule?',
    choice(['It shifts right','It stays fixed because only the price level changed','It shifts left'],2),
    'Everything else equal, a higher wage raises the cost of making a unit.',
    'A rise in negotiated wages raises production costs at each price level. SRAS shifts left. A change in the current price level alone would instead move the economy along SRAS.',
    ['Did an input cost change?','Yes, labor got more expensive','No, only product prices changed','A wage is the price a firm pays for labor.']);

  unit('Long-run supply');
  ask('Find sustainable output',
    'An economy can sustainably produce $100 billion at full employment. The price level doubles and all wages and input prices eventually adjust.',
    'If technology and resources stay the same, where does LRAS stand?',
    choice(['Vertical at $200 billion','Upward sloping through $100 billion','Vertical at $100 billion','Horizontal at the new price level'],2),
    'Separate changes in dollar prices from changes in what the economy can produce.',
    'Long-run aggregate supply (LRAS) is vertical at potential real GDP. When wages and prices fully adjust, doubling dollar prices cannot double productive capacity. There is no lasting inflation–unemployment trade-off in this model.',
    ['Did the economy gain any workers, capital or technology?','No','Yes','The change was nominal. The real resources stayed the same.']);
  ask('A permanent improvement',
    ['A lasting productivity improvement lets the workforce make more goods with the same hours.',
     'A lasting software improvement spreads from game studios to the wider economy. Workers can now make more with the same hours.',
     'A new training method spreads across the economy. Workers become permanently more productive.'],
    'Show only the change in long-run capacity. Hold AD and SRAS fixed to isolate it.',shift('LRAS right'),
    'Look for the line that marks sustainable real output. In which direction does higher capacity move it?',
    'Greater productivity raises potential GDP, shifting LRAS right. It can also shift SRAS right in a fuller model. Here we isolated capacity, the same idea as an outward shift of the production possibilities curve (PPC).',
    ['With the same resources, is the new sustainable output larger or smaller?','Larger','Smaller','Better productivity lets the same inputs produce more.']);
  ask('Above potential for a while',
    'Factories add overtime for a holiday rush. No new machines, lasting productivity gains or permanent labor-force changes occur.',
    'How can current real GDP compare with potential GDP?',
    choice(['It can briefly exceed potential while LRAS stays fixed','It can never exceed potential','Any extra production permanently raises LRAS'],0),
    'Distinguish the output that can be maintained from an unusually busy month.',
    'Temporary overtime can push actual output beyond sustainable full-employment output. LRAS stays put. Economy-wide increases in resources or productivity can raise sustainable capacity.',
    ['Can firms run overtime for one rush without changing their equipment?','Yes','No','Intensity of use can change before productive capacity does.']);

  unit('Equilibrium & gaps');
  ask('Read the intersection',
    'The graph uses billions of dollars for real GDP and an index for the price level.',
    'What is the short-run equilibrium pair (real GDP, price level)?',
    choice(['(100, 100)','(90, 110)','(110, 90)','(100, 120)'],1,graph(0,-20)),
    'Locate the intersection of AD and SRAS. Read across for the price level and down for real GDP.',
    'AD meets SRAS at Y = 90 and PL = 110. LRAS marks potential output of 100. The current economy is $10 billion below potential, even though the price level is above 100.',
    ['Which two curves determine current output?','AD and SRAS','AD and LRAS','Current buyers and producers meet where AD and SRAS cross.'],
    [['(110, 90)','Check which variable is on the horizontal axis.'],['(100, 100)','You used potential output. Find where planned demand equals short-run supply.']]);
  ask('Put a number on the gap',
    'Use the graph. Define the signed output gap as actual real GDP minus potential real GDP.',
    'What is the signed gap?',{...number(10,'billion dollars'),graph:graph(20)},
    'Read actual output at the dot and potential at the vertical LRAS line.',
    'Actual output is 110 and potential is 100. The gap is +10, an inflationary gap. At this point unemployment is below its natural rate.',
    ['Is the dot to the right or to the left of LRAS?','To the right','To the left','The dot’s horizontal position shows that output is above potential.'],
    [[-10,'Your distance is correct. Subtract potential from actual.'],[110,'That is actual output. How far is it from potential?']]);
  ask('Which equilibrium?',
    'Real GDP is $480 billion and full-employment output is $500 billion. Buyers and sellers agree on the current quantity.',
    'Which statement fits?',
    choice(['Long-run equilibrium because demand equals supply','Short-run equilibrium with a recessionary gap','Short-run equilibrium with an inflationary gap'],1),
    'Compare actual and potential. Long-run equilibrium requires AD and SRAS to intersect on LRAS.',
    'Actual output is $20 billion below potential. AD and SRAS can intersect away from LRAS. All three must meet for long-run equilibrium in this model. Full employment still allows the natural rate of unemployment.',
    ['Is the economy producing less than it can sustain?','Yes','No','Comparing 480 to 500 shows unused capacity.']);

  unit('Short-run shocks');
  ask('An expensive shortage',
    'A temporary shortage of imported inputs pushes production costs up across the economy. Aggregate demand and the labor force stay constant.',
    'Pick the short-run combination for real GDP, the price level and unemployment.',
    choice(['GDP ↓   ·   Prices ↑   ·   Unemployment ↑','GDP ↓   ·   Prices ↓   ·   Unemployment ↑','GDP ↑   ·   Prices ↑   ·   Unemployment ↓','GDP ↓   ·   Prices ↑   ·   Unemployment ↓'],0),
    'Move SRAS left on the graph. Follow output first, then think about hiring.',
    'A negative supply shock raises the price level while reducing real output and employment. Unemployment rises. Rising prices with weak output is often called stagflation. The inflationary pressure comes from costs.',
    ['At a fixed selling price, are firms willing to supply more or less now?','Less','More','Costlier inputs squeeze the return on each unit. SRAS shifts left.'],
    [['GDP ↓   ·   Prices ↑   ·   Unemployment ↓','You got both graph axes. If less is produced, think about how many workers are needed.'],['GDP ↓   ·   Prices ↓   ·   Unemployment ↑','Those signs would fit a fall in demand. The event hit production costs first.']]);
  ask('Recognize the shock',
    'The price level rises, real output rises and unemployment falls. Assume just one curve shifted from full employment.',
    'Recreate the change on the graph.',shift('AD right'),
    'Use the dot. You need it to move up and right together.',
    'A rightward AD shift makes firms expand output along upward-sloping SRAS. Increased hiring brings unemployment down. The rise in the price level comes from demand-pull pressure.',
    ['Did output and the price level move together or apart?','Together','Apart','With SRAS upward sloping, a demand shock moves both variables in the same direction.']);
  ask('Costs fall instead',
    ['Shipping costs fall for all firms. AD is fixed and firms pass on some of the saving.',
     'Shipping consoles, computers and other goods becomes cheaper nationwide. AD stays fixed.',
     'Freight becomes cheaper for sports suppliers and all other industries. AD stays fixed.'],
    'Which outcome fits a positive short-run supply shock?',
    choice(['Lower prices and lower output','Higher prices and higher output','Lower prices and higher output'],2),
    'A positive supply shock moves SRAS right along a downward-sloping AD curve.',
    'Lower costs increase short-run supply. Output and employment rise while the price level falls. With one supply shift, output and the price level move in opposite directions.',
    ['Do firms want to sell more or less at the old price level?','More','Less','Lower production costs raise the quantity supplied at the old price level.']);

  unit('Self-adjustment');
  ask('A recession with no new policy',
    'A fall in demand left actual output below potential. Demand stays at this lower level. No new policy is adopted. Give wages time to adjust.',
    'Move the curve that brings output back to full employment.',shift('SRAS right',-20),
    'With many job seekers, what happens to nominal wages over time? Follow the effect on production costs.',
    'Unemployment above its natural rate puts downward pressure on nominal wages. As cost per unit falls, SRAS shifts right. Real GDP returns to 100 at a lower price level, and unemployment returns to its natural rate. AD stays put.',
    ['In this recession, which pressure do nominal wages face?','Downward','Upward','Employers have more applicants per opening, so wages face downward pressure.']);
  ask('An overheated economy',
    'After a demand boom, real GDP exceeds potential. Demand stays high, with no new policy or change in productive capacity.',
    'Put the self-adjustment process in causal order.',
    order(['SRAS shifts left','Workers are scarce at prevailing wages','Real output moves back to potential','Nominal wages and unit costs rise'],[1,3,0,2]),
    'Start with the labor market. Firms compete for scarce workers when unemployment is unusually low.',
    'Competition for workers bids up nominal wages. Costs rise, SRAS shifts left, real output returns to potential, unemployment returns to its natural rate and the price level rises further.',
    ['During the boom, is unemployment above or below its natural rate?','Below','Above','Producing above potential usually means unusually heavy use of labor.']);
  ask('A temporary supply shock fades',
    'A one-time increase in input costs shifted SRAS left. The increase reverses completely. AD, resources and technology have stayed fixed.',
    'Where does the economy end up relative to its original long-run equilibrium?',
    choice(['Same potential output and original price level','Lower potential output and a higher price level','Same potential output and a permanently higher price level'],0),
    'Restore the original SRAS. Have either AD or LRAS moved?',
    'The cost reversal shifts SRAS back right. With AD and potential unchanged, the curves meet at the original output and price level. A permanent loss of resources would be a different case.',
    ['Did the shock permanently destroy productive capacity?','No','Yes','The input cost reversed, and the economy still has its original resources.']);

  unit('Fiscal policy');
  ask('Close a recessionary gap',
    ['GDP is $60 billion below potential. MPC is 0.75. The government can buy construction services. Use the simple fixed-price model with no other offsets.',
     'GDP is $60 billion below potential. MPC is 0.75. The government can buy digital infrastructure from domestic firms. Use the simple fixed-price model with no other offsets.',
     'GDP is $60 billion below potential. MPC is 0.75. The government can buy construction services for public facilities. Use the simple fixed-price model with no other offsets.'],
    'What increase in government purchases would close the gap in this model?',number(15,'billion dollars'),
    'The required change in GDP is given. Divide it by the spending multiplier.',
    'MPS is 0.25, so the spending multiplier is 4. Solve 4 × ΔG = 60. Increasing purchases by $15 billion can generate a $60 billion rise in real GDP in this simple model.',
    ['Is $60 billion the target GDP change or the initial purchase?','Target GDP change','Initial purchase','The desired outcome already includes the multiplier. Work backward to find the first purchase.'],
    [[240,'Multiplying would find the result of a $60 billion purchase. Here you know the result and need the purchase.'],[60,'That is the output gap. Account for later spending rounds.'],[20,'That amount fits a lump-sum tax cut. Government purchases enter demand directly.'],[4,'That is the spending multiplier. Which purchase multiplied by 4 gives 60?']]);
  ask('Cool down a boom',
    'An economy is $60 billion above potential. MPC is 0.75. Use lump-sum taxes alone and the same simple fixed-price model.',
    'What signed tax change closes the gap? Use a positive number for a tax increase.',number(20,'billion dollars'),
    'Target ΔY = −60. The tax multiplier is −MPC ÷ (1 − MPC).',
    'The tax multiplier is −3. Solve −3 × ΔT = −60, giving a $20 billion tax increase. Consumption drops by $15 billion initially. The spending multiplier of 4 turns that into a $60 billion fall.',
    ['To slow an overheating economy, should disposable income rise or fall?','Fall','Rise','Contractionary fiscal policy reduces demand. A tax increase leaves households less to spend.'],
    [[15,'That magnitude works for purchases. The first consumption change is only 75% of the tax change.'],[-20,'The size fits. A tax cut would add demand to the boom.'],[-15,'A $15 billion cut in purchases fits. Check the sign and size for taxes.']]);
  ask('Which move expands demand?',
    'The legislature votes to raise household transfer payments during a recession. Recipients spend some of the money. Assume no offsetting changes.',
    'Show the policy’s short-run effect on demand.',shift('AD right',-20),
    'A transfer affects disposable income first. Which part of spending changes when recipients make purchases?',
    'Higher transfers increase disposable income and then consumption, shifting AD right. Purchases by government enter G directly. Transfers affect spending indirectly, like tax cuts. Real GDP and the price level rise in the short run. The graph illustrates direction.',
    ['Is the payment itself a government purchase of final output?','No, households decide how much to spend','Yes, all transfers count in G','A transfer changes who has income. Consumption rises when the recipient spends it.']);
  ask('When good timing goes wrong',
    'A recession starts. Lawmakers debate a public works bill for five months. Construction contracts take another four months. The economy recovers before the work begins.',
    'Why could the stimulus arrive too late?',
    choice(['The tax multiplier is positive','Approval and implementation take time','Automatic benefits always require a new law'],1),
    'Trace how long it takes from identifying a problem to actual spending.',
    'Discretionary policy involves decisions and implementation. During those delays the gap may close or reverse, so a late expansion can add to inflationary pressure.',
    ['Was the spending triggered automatically under existing rules?','No, a new decision was needed','Yes, no approval was necessary','Debate and contracting both delay the spending.']);

  unit('Automatic stabilizers');
  ask('What kicks in on its own?',
    ['A recession leads to layoffs across the country. Existing benefit and income tax rules are unchanged.',
     'Game studios and other employers cut staff in a nationwide recession. Existing benefit and income tax rules are unchanged.',
     'Event organizers and other employers cut staff in a nationwide recession. Existing benefit and income tax rules are unchanged.'],
    'Which response is an automatic stabilizer?',
    choice(['A new emergency tax cut passes','The central bank changes its policy rate','More eligible workers collect existing unemployment benefits','A new public stadium bill passes'],2),
    'Look for a change in actual payments that needs no new decision.',
    'Under existing rules more people qualify, so transfer payments rise. Lower incomes also reduce income tax collections. Both changes soften the fall in disposable income, consumption and AD.',
    ['Can more workers receive benefits without lawmakers changing the program?','Yes','No','More people can meet an existing eligibility rule when unemployment rises.'],
    [['A new emergency tax cut passes','It may support demand, but it requires a new decision. Look for a built-in response.'],['The central bank changes its policy rate','That is a monetary policy decision. Check for an existing fiscal rule.']]);
  ask('A smaller drop in take-home pay',
    'A worker’s pretax income falls by $100. Each dollar of that lost income would have been taxed at 20%. Ignore benefits and any other changes.',
    'By how many dollars does take-home pay fall? Enter the size of the fall.',number(80,'dollars'),
    'Calculate how much less tax is owed. That offsets part of the $100 income loss.',
    'Tax payments automatically fall by $20. Take-home pay falls by $100 − $20 = $80. This cushions spending without a change in the tax rate.',
    ['As taxable income falls, what happens to the dollars paid in tax?','They fall','They rise','The same rate applies to fewer dollars of taxable income.'],
    [[20,'That is the fall in taxes. What remains of the initial $100 loss?'],[100,'That is the pretax loss. Taxes also fall under the existing rule.'],[-80,'Your signed change is right. Enter the magnitude of the loss here.']]);
  ask('The same rules in a boom',
    'As an economy expands, incomes and employment grow. Income tax rates and benefit rules stay unchanged.',
    'Which combination tends to slow the expansion automatically?',
    choice(['Tax receipts rise and unemployment benefit payments fall','Tax receipts fall and benefit payments rise','Lawmakers vote to raise taxes','Both tax receipts and benefit payments fall'],0),
    'Apply the existing rules to higher incomes and fewer eligible unemployed workers.',
    'Higher tax receipts and lower unemployment benefits moderate the increase in disposable income. Consumption and AD grow less than they otherwise would. The same rules cushion a downturn in the opposite direction.',
    ['If employment grows, do more or fewer workers typically qualify for unemployment benefits?','Fewer','More','More jobs mean fewer people generally need unemployment support.']);

  // A new, unprompted application after each topic where support was needed.
  function transfer(index,label,scene,prompt,task,hint,why) {
    const t=topics[index-1];
    t.transfer=t.num+'.extra';
    steps[t.transfer]={label,scene,prompt,...task,hint,why,next:steps[t.ids.at(-1)].next};
  }
  transfer(1,'Investment plans change','Firms become pessimistic and cancel planned factory projects at every price level. Existing factories and technology are unchanged.',
    'Show the immediate change in spending.',shift('AD left'),
    'Purchases of newly produced capital count as investment.',
    'Less planned investment reduces aggregate spending. AD shifts left. In the short run real GDP and the price level fall.');
  transfer(2,'An increase in taxes','Households save 25% of each extra dollar. Lump-sum taxes rise by $8 billion. Use the simple fixed-price model without other offsets.',
    'Find the signed change in real GDP.',number(-24,'billion dollars'),
    'Convert the saving share to MPC, then use the tax multiplier.',
    'MPC = 0.75. The tax multiplier is −0.75 ÷ 0.25 = −3. An $8 billion tax increase reduces real GDP by $24 billion.');
  transfer(3,'Cheaper raw materials','Input prices fall across the country. Planned purchases and long-run capacity are unchanged.',
    'Show the short-run shift.',shift('SRAS right'),
    'At the old selling price, what happens to the cost of production?',
    'When each unit costs less to make, firms supply more at each price level. SRAS shifts right. Real GDP rises and the price level falls.');
  transfer(4,'A smaller workforce','A permanent wave of emigration reduces the labor force. Other productive resources and technology stay fixed.',
    'Show only the effect on long-run potential output.',shift('LRAS left'),
    'Think about sustainable production with fewer workers.',
    'With fewer workers, the economy can sustainably produce less. LRAS moves left. We have isolated the capacity effect.');
  transfer(5,'A different scale','Potential real GDP is $1,200 billion. Current output at the AD–SRAS intersection is $1,155 billion.',
    'Find the signed gap, actual minus potential.',number(-45,'billion dollars'),
    'The economy is producing less than its potential.',
    '1,155 − 1,200 = −45. This is a recessionary gap of $45 billion.');
  transfer(6,'Work backward from the data','The price level falls and unemployment rises. There is a single shock and a fixed labor force.',
    'Recreate the shock.',shift('AD left'),
    'Higher unemployment generally accompanies lower output. Look for both GDP and the price level falling.',
    'When AD shifts left, the equilibrium moves down along SRAS. Output and the price level fall, and unemployment rises.');
  transfer(7,'Above potential without policy','Aggregate demand rose and stays high. Productive capacity is unchanged. Wages can now adjust.',
    'Show the automatic return to full employment.',shift('SRAS left',20),
    'A tight labor market puts upward pressure on nominal wages.',
    'As nominal wages rise, higher costs shift SRAS left. Output returns to 100. The price level rises further and unemployment returns to its natural rate.');
  transfer(8,'A different output gap','Real GDP is $40 billion above potential. MPC is 0.8. Use the simple fixed-price model without other offsets.',
    'Find the signed change in government purchases needed to close the gap.',number(-8,'billion dollars'),
    'The target change in GDP is negative. Divide it by the spending multiplier.',
    'The spending multiplier is 5. A cut in purchases of $8 billion produces −8 × 5 = −40, closing the inflationary gap.');
  transfer(9,'Tax collections rise','With no change to tax rules, employment and incomes rise. Total tax payments rise too.',
    'What is the effect relative to keeping tax payments fixed?',
    choice(['Disposable income grows more slowly, moderating demand','A new law is necessary','Disposable income grows faster, adding to the boom'],0),
    'Consider how much of each additional dollar households can keep.',
    'Some extra income flows into taxes. Household spending rises by less than it otherwise would, so the existing tax system dampens the expansion.');

  const targets=[
    ['telling a change in household spending from a change in firms’ production costs','telling a movement along AD from a shift in AD','tracing a price change through money demand, interest rates and spending','identifying exports from the domestic seller’s perspective','linking investment plans to AD'],
    ['separating the saved share from the spent share of extra income','multiplying the first purchase by 1 ÷ MPS','using the sign and the first round of a tax change','converting the saving share to MPC before finding the tax multiplier'],
    ['linking input costs to how much firms sell at the same price level','comparing fixed nominal wages with changing output prices','connecting expected inflation to wage costs','telling a cost decrease from an increase in demand'],
    ['separating dollar prices from real productive capacity','mapping higher productivity to the location of LRAS','distinguishing temporary overtime from sustainable output','connecting the size of the workforce to potential output'],
    ['reading current output and the price level at the AD–SRAS intersection','subtracting potential GDP from actual GDP in that order','distinguishing a short-run intersection from full employment','using the sign of an output gap to name it'],
    ['following a supply shock from costs to output, prices and hiring','using the joint movement of output and prices to identify a shock','identifying opposite price and output changes after a supply shock','working backward from unemployment to output and demand'],
    ['tracing a recession through wages, costs and short-run supply','ordering wage and supply adjustments in an inflationary gap','distinguishing a temporary input shock from a loss of capacity','closing a positive gap through wages while holding AD fixed'],
    ['working backward from a target GDP change to government purchases','choosing the sign and size of a tax change to cool a boom','tracing a transfer through disposable income and consumption','recognizing decision and implementation delays','choosing the sign and size of a change in purchases'],
    ['separating payments under an existing rule from a new policy vote','subtracting tax relief from lost gross pay','following tax receipts and benefits in an expansion','linking rising tax payments to growth in take-home pay']
  ];
  topics.forEach((t,i)=>[...t.ids,t.transfer].forEach((id,j)=>{steps[id].target=targets[i][j]}));

  // Each fresh case is paired with just one underlying decision.
  function parallel(id,label,scene,prompt,task,hint,why,coach,errors=[]) {
    const key=id+'.new';
    steps[id].retest=key;
    steps[key]={label,scene,prompt,...task,hint,why,coach,target:steps[id].target,
      misses:errors.map(([answer,feedback])=>({answer,feedback}))};
  }
  const originalPair=[1,3,1,2,2,2,1,1,3];
  topics.forEach((t,i)=>{
    const q=steps[t.ids[originalPair[i]-1]];
    q.retest=t.transfer;
    steps[t.transfer].target=q.target;
  });
  parallel('3.1.2','Prices rise across the economy','The overall price level rises. There is no separate change in spending plans at a given price level.',
    'What happens on the AD graph?',choice(['Shift AD left','Move up and left along AD','Shift AD right','Move down and right along AD'],1),
    'Which variable changed on the vertical axis?',
    'A higher price level means a smaller quantity of real output demanded on the same AD curve. Move up and left.',
    ['Did spending change at a fixed price level?','No','Yes','Only the variable on the vertical axis changed.']);
  parallel('3.1.3','Run the chain backward','Prices fall across the economy. Nominal money supply is fixed.',
    'Trace the interest rate effect starting with the price change.',order(['Borrowing becomes cheaper','The price level falls','Interest-sensitive purchases increase','Less money is needed for transactions'],[1,3,0,2]),
    'Start with how much money it takes to make the same purchases.',
    'Fewer dollars are needed for transactions. Money demand falls, lowering interest rates and encouraging interest-sensitive spending.',
    ['Does the same basket now take more dollars or fewer?','Fewer','More','Lower prices reduce the amount needed to buy the basket.']);
  parallel('3.1.4','A slowdown abroad','Foreign households buy fewer goods made in this country. Domestic purchases and imports are unchanged.',
    'What happens to domestic AD?',choice(['Net exports and AD both rise','Investment and AD both fall','Net exports fall and AD shifts left'],2),
    'Think from the domestic producer’s perspective.',
    'Fewer sales abroad mean exports go down. With unchanged imports, net exports fall and AD shifts left.',
    ['Whose exports are falling?','The domestic economy’s','The foreign economy’s','The domestic firms sell to buyers abroad.']);
  parallel('3.2.1','A second paycheck','Of an extra $200 after tax, a worker saves $50. Each of these eight tiles is $25.',
    'Mark the fraction spent.',{type:'tiles',parts:8,answer:6},'Separate dollars saved from dollars spent.',
    'The worker spends $150, equal to six $25 tiles. MPC is 0.75 and MPS is 0.25.',
    ['Which dollars should you mark?','The money spent','The money saved','Start with all eight tiles and leave out the savings.'],[[2,'Those are the saved tiles. Which ones count as spending?']]);
  parallel('3.2.2','An investment boost','Firms increase investment by $9 billion. Households save 20% of extra income. Assume fixed prices and no other leakages.',
    'What is the total change in GDP?',number(45,'billion dollars'),'Use the share saved to find the spending multiplier.',
    'The multiplier is 1 ÷ 0.2 = 5. Multiplying $9 billion by 5 gives $45 billion.',
    ['What fraction leaves each spending round?','0.20','0.80','Saving is the portion that does not become the next purchase.'],[[5,'That is the multiplier. Use it with the investment amount.'],[9,'Include the spending that follows the initial investment.']]);
  parallel('3.3.2','Selling prices decline','The price of firms’ output falls unexpectedly. Hourly pay is locked in by contract.',
    'What happens along SRAS?',choice(['Real labor cost rises and output falls','Real labor cost falls and output rises','Potential output rises permanently'],0),
    'A fixed nominal wage now buys more goods.',
    'The real wage rises because product prices fall while money wages stay fixed. Firms reduce production along SRAS.',
    ['What happens to the purchasing power of the same wage?','It rises','It falls','The wage buys more at lower prices.']);
  parallel('3.3.3','Wage contracts reset','Lower expected inflation leads workers to accept lower nominal wages in new contracts. Output per worker is unchanged.',
    'Show the short-run supply change.',shift('SRAS right'),'Changes in wage costs affect supply at every selling price.',
    'Lower nominal wages reduce production costs, shifting short-run supply right. Planned demand and potential output stay fixed.',
    ['What changed directly?','Input cost','Consumer demand','Wages are a cost per worker.']);
  parallel('3.4.1','Different prices, same resources','The economy can sustain $600 billion of real output. All prices and wages eventually fall by 10%. Capacity stays fixed.',
    'Which line represents long-run supply?',choice(['Vertical at $540 billion','Vertical at $600 billion','Horizontal at the lower price level'],1),
    'Which quantity depends on the number of goods the economy can sustainably produce?',
    'Changing all nominal prices and wages leaves productive capacity unchanged. LRAS stays vertical at $600 billion.',
    ['Did any resources disappear?','No','Yes','Output capacity depends on real resources and technology.']);
  parallel('3.4.3','A weekend rush','Many firms add temporary weekend shifts. No new capital is installed and the labor force is unchanged.',
    'Which outcome is possible?',choice(['LRAS must shift right','Only the price level can rise','Real GDP exceeds potential temporarily'],2),
    'Distinguish operating hours from sustainable capacity.',
    'Using existing resources more intensely can raise current production above the sustainable rate without moving LRAS.',
    ['Are the extra shifts permanent?','No','Yes','The temporary rush changes the intensity of production.']);
  parallel('3.5.1','A new intersection','The horizontal axis measures real GDP in billions. The vertical axis is an index.',
    'Read the short-run equilibrium as (real GDP, price level).',choice(['(90, 110)','(100, 100)','(110, 90)'],2,graph(0,20)),
    'Start at the dot. Read down first, then across.',
    'The horizontal coordinate is 110 and the vertical coordinate is 90. Full-employment output is still 100.',
    ['Which variable goes first?','Real GDP','Price level','The first coordinate comes from the horizontal axis.']);
  parallel('3.5.3','All three curves','An economy produces $850 billion, exactly its potential. AD and SRAS intersect at that output.',
    'How would you describe the economy?',choice(['It must have zero unemployment','Short-run and long-run equilibrium coincide','There is a recessionary gap'],1),
    'Compare the intersection with the location of LRAS.',
    'All three curves meet. The output gap is zero, and unemployment can still be at a positive natural rate.',
    ['Where is the AD–SRAS intersection relative to LRAS?','On it','To its left','Current and potential output match.']);
  parallel('3.6.1','Cheaper electricity','Electricity becomes cheaper for producers. Planned spending and the labor force stay fixed.',
    'Choose the immediate outcome.',choice(['Output rises, prices rise, unemployment falls','Output rises, prices fall, unemployment falls','Output falls, prices fall, unemployment rises'],1),
    'Follow a right shift in SRAS along AD.',
    'When unit costs fall, SRAS shifts right. Firms produce more and hire more, while the price level falls.',
    ['Do lower unit costs increase or decrease short-run supply?','Increase','Decrease','At the same selling price more production becomes worthwhile.']);
  parallel('3.6.3','A cost spike','Insurance becomes more expensive per unit for producers throughout the economy. Demand stays fixed.',
    'How do real GDP and the price level respond?',choice(['Output falls and prices rise','Both fall','Both rise'],0),
    'Locate the new equilibrium after a negative supply shock.',
    'SRAS shifts left along AD, so the economy produces less at a higher price level.',
    ['At a fixed price, will firms supply more or less?','Less','More','Higher unit costs discourage production.']);
  parallel('3.7.2','A second overheated economy','Demand stays high after a boom. There is no new policy or change in productive resources.',
    'Put the return to potential in order.',order(['Output falls back to potential','Nominal labor costs rise','The labor market becomes tight','SRAS shifts left'],[2,1,3,0]),
    'Begin with firms competing for workers.',
    'Scarce workers push wages up. Rising costs shift SRAS left. Output returns to potential and the price level rises further.',
    ['Do firms face a surplus of workers during the boom?','No','Yes','Low unemployment makes workers scarcer.']);
  parallel('3.7.3','A temporary cost saving ends','A temporary decline in shipping costs shifted SRAS right from full employment. Costs now return to their original level. AD and capacity are unchanged.',
    'Which change restores the original equilibrium?',choice(['AD shifts left','LRAS shifts right','SRAS shifts left'],2),
    'Only the input-cost change is reversing.',
    'Shipping costs return to their starting level. SRAS moves back left to its original location. The economy returns to its original output and price level.',
    ['Are costs rising or falling as the temporary discount ends?','Rising','Falling','Losing the discount makes shipping more expensive again.']);
  parallel('3.8.2','Use taxes in a recession','Output is $36 billion below potential. MPC is 0.8. Use lump-sum taxes alone in a simple fixed-price model without other offsets.',
    'Enter the signed change in taxes that would close the gap.',number(-9,'billion dollars'),
    'The required GDP change is positive. Divide that target by the tax multiplier.',
    'The tax multiplier is −0.8 ÷ 0.2 = −4. Solving 36 ÷ (−4) gives −9. A $9 billion tax cut increases initial consumption by $7.2 billion and total output by $36 billion.',
    ['To stimulate demand, should households keep more or less income?','More','Less','A tax cut raises disposable income.'],
    [[9,'Your magnitude works. Would a tax increase raise household spending?'],[7.2,'That is the initial spending needed. Households save some of the tax cut.'],[-7.2,'The sign fits. Use the tax multiplier, since only part of the tax cut is spent.']]);
  parallel('3.8.3','Benefits are reduced','Lawmakers cut transfers during a boom. Households normally spend a share of those payments. No other changes occur.',
    'Show the effect on spending.',shift('AD left',20),'Trace the transfer through households’ disposable income.',
    'Lower transfers reduce disposable income and consumption, so AD shifts left. Transfers are separate from direct purchases of final goods and services.',
    ['Which component responds when recipients buy less?','Consumption','Government purchases','Households change their purchases when their disposable income changes.']);
  parallel('3.8.4','A project waits for permits','Lawmakers already passed a construction program. No work can begin until permits are issued and contractors are hired.',
    'Which delay is illustrated?',choice(['Implementing an approved policy','Deciding whether to pass the bill','A tax change under existing rules'],0),
    'Which part of the process is already complete?',
    'The law has passed. Contracting and permits delay the actual spending, which is an implementation lag.',
    ['Has the government made its decision?','Yes','No','An approved law still takes time to put into place.']);
  parallel('3.9.1','Income falls under existing rules','Taxable incomes fall during a downturn. Tax rates do not change.',
    'Which response happens automatically?',choice(['A new construction bill passes','The legislature lowers tax rates','Income tax collections fall'],2),
    'Look for the outcome that requires no new decision.',
    'The same rates apply to a smaller tax base. Tax collections fall, which cushions the decline in take-home pay.',
    ['Did anyone need to approve a new rate?','No','Yes','The existing tax rules apply to lower incomes.']);
  parallel('3.9.2','A raise and existing tax rules','A worker earns an extra $200 in taxable income. The marginal tax rate on those dollars is 25%. Ignore transfers.',
    'How many extra dollars reach the worker after tax?',number(150,'dollars'),'Subtract the additional taxes from the raise.',
    'The increase in taxes is $50, so the worker takes home $200 − $50 = $150.',
    ['What does the 25% measure?','The share owed in taxes','The share the worker keeps','The worker keeps the rest after paying the tax.'],[[50,'That is the extra tax owed. What portion of the raise is left?']]);

  // A short route through existing decisions. Other work remains untouched.
  const scan=['3.1.1','3.2.2','3.3.1','3.4.2','3.5.1','3.6.1','3.7.1','3.8.1','3.9.1'];
  steps['3.8.extra'].misses=[
    {answer:8,feedback:'Your size is right. Would increasing purchases cool a boom or add to it?'},
    {answer:10,feedback:'That size fits a tax increase. Check which policy tool the question asks for.'},
    {answer:-200,feedback:'The target already includes all spending rounds. Work backward from it.'}
  ];
  steps['3.8.extra'].coach=['For output above potential, which way must spending move?','Down','Up','To close an inflationary gap with purchases, reduce the initial spending.'];
  steps['3.2.extra'].coach=['If households save 25 cents out of a dollar, how much is spent?','75 cents','25 cents','The spent share enters the first consumption round.'];
  steps['3.1.extra'].coach=['Which part of AD includes new factory construction?','Investment','Consumption','Firms buy new capital goods as investment.'];
  steps['3.3.extra'].coach=['At the same selling price, what happens to the margin on a unit?','It grows','It shrinks','Lower input costs leave a larger margin at the old selling price.'];
  steps['3.4.extra'].coach=['Did actual resources change, or only how much they cost?','Actual resources','Only their cost','A smaller workforce changes how much output the economy can sustain.'];
  steps['3.5.extra'].coach=['Is current output above or below potential?','Below','Above','Actual GDP is the smaller of the two values.'];
  steps['3.6.extra'].coach=['If unemployment rises, what usually happens to production?','It falls','It rises','Fewer people employed normally means less output.'];
  steps['3.7.extra'].coach=['Which way do nominal wages move in a tight labor market?','Up','Down','Competition for workers raises wages and puts pressure on costs.'];
  steps['3.9.extra'].coach=['Does the worker keep the entire extra paycheck?','No','Yes','Some of the added income goes toward taxes.'];
  const spendingExample='In another economy, MPC is 0.5. Every $1 of purchases generates $2 in total. To increase GDP by $10, start with a $5 purchase. Check it by multiplying back.';
  const taxesExample='In another economy with MPC of 0.5, a $6 tax cut raises spending by $3 initially. With a spending multiplier of 2, GDP rises by $6. A tax increase reverses the direction.';
  for (const id of ['3.8.1','3.8.extra','3.2.2','3.2.2.new']) steps[id].example=spendingExample;
  for (const id of ['3.8.2','3.8.2.new','3.2.3','3.2.extra']) steps[id].example=taxesExample;

  function probe(q,v) {
    if (q.type==='number' && v===-q.answer && q.answer!==0) {
      if (q===steps['3.8.extra'] || q===steps['3.8.1']) {
        return ['You found the size. What must happen to GDP to close this gap?',q.answer<0?'GDP must fall':'GDP must rise',q.answer<0?'GDP must rise':'GDP must fall','Purchases and GDP change in the same direction. Use that sign for the spending change.'];
      }
      if (q===steps['3.8.2'] || q===steps['3.8.2.new']) {
        return ['Your size fits. What needs to happen to disposable income?',q.answer<0?'It must rise':'It must fall',q.answer<0?'It must fall':'It must rise','Tax payments and disposable income move in opposite directions.'];
      }
    }
    if(q===steps['3.8.1'] && v===240) return ['The multiplier is 4. Which equation has $60 billion as the outcome?', '4 × change in purchases = 60', '4 × 60 = change in purchases','The initial purchase is multiplied by 4 to get the total rise. Solve for the initial amount.'];
    if(q===steps['3.8.1'] && v===20) return ['Which multiplier fits the tool being used?', 'Government purchases', 'Lump-sum taxes', 'The government buys output directly. The entire first purchase counts as spending.'];
    if(q.type==='shift') {
      const [curve]=v.split(' '),[rightCurve,dir]=q.answer.split(' ');
      if(curve!==rightCurve) return null;
      const positive=dir==='right';
      const axis=curve==='LRAS'?'sustainable output':curve==='AD'?'the quantity buyers want at the same price level':'the quantity firms supply at the same price level';
      if (q.graph.d!==0 && curve==='SRAS') {
        return ['You picked SRAS. How do wages change in this labor market?',positive?'They fall':'They rise',positive?'They rise':'They fall',
          positive?'Excess unemployment pushes wages down, so firms can supply more at a given price level.':'Tight labor markets push wages up, so firms supply less at the same price level.'];
      }
      if (q.label==='Recognize the shock' || q.label==='Work backward from the data')
        return ['You picked AD. Where should the new output dot be?',positive?'Right of its start':'Left of its start',positive?'Left of its start':'Right of its start',positive?'Higher output is farther right on the real GDP axis.':'Higher unemployment implies lower real output, farther left on the horizontal axis.'];
      return ['You picked '+curve+'. What happens to '+axis+'?',positive?'It increases':'It decreases',positive?'It decreases':'It increases',
        positive?'More real output is farther right on the horizontal axis.':'Less real output is farther left on the horizontal axis.'];
    }
    if (q.label==='Spending in rounds' && v===4)
      return ['You have a multiplier of 4. What remains to be applied?','The $12 billion investment','Another 75% reduction','The multiplier already sums the spending rounds. Apply it to the investment.'];
    if (q.label==='A tax cut changes the first round' && v===50)
      return ['How much of a $10 billion tax cut is spent in the first round?','$8 billion','$10 billion','Households spend 80% of the tax cut. Apply the spending multiplier to that amount.'];
    if (q.label==='A tax cut changes the first round' && v===8)
      return ['Is $8 billion one round or the sum of every round?','One round','The sum','The new spending becomes income for someone else. Multiply the first round by 1 ÷ MPS.'];
    if (q.label==='A smaller drop in take-home pay' && v===20)
      return ['Which amount is $20?','The reduction in taxes','The loss of gross income','The tax reduction cushions the $100 loss in gross income. Subtract it from the size of that loss.'];
    return null;
  }
  function contrast(q,r) {
    if(!r.tries.length || r.coachPick!==1) return '';
    const v=r.tries.at(-1);
    if(q.type==='shift') {
      const curve=v.split(' ')[0],goal=q.answer.split(' ')[0];
      if(curve===goal) return 'You chose '+goal+' correctly. Your first direction was '+v.split(' ')[1]+'. '+(r.probe||q.coach)[3];
      if(q.graph.d!==0 && goal==='SRAS') return 'You recognized the wage pressure. Your move changed '+curve+'. Keep demand and capacity fixed and follow the effect of wages on firms’ costs.';
      if(goal==='LRAS') return 'You identified a change in sustainable output. Your first move changed '+curve+'. Find the vertical line that represents capacity.';
      if(goal==='SRAS' && q!==steps['3.7.extra']) return 'Your first move shifted '+curve+'. You have now traced the effect on firms’ costs. Use the curve for what producers offer at a given selling price.';
      if(goal==='AD' && (q===steps['3.6.2']||q===steps['3.6.extra'])) return 'Your first move shifted '+curve+'. Now check the dot. You need the price level and output to move in the same direction.';
      if(goal==='AD') return 'Your first move shifted '+curve+'. You have identified a spending decision. Which curve tracks what buyers plan to purchase?';
    }
    if(q===steps['3.8.1'] && v===240) return 'You picked the equation with 60 as its result. Your first calculation multiplied 60 by 4. What initial purchase gives 60 after multiplying by 4?';
    if(q===steps['3.8.1'] && v===20) return 'You identified purchases as the tool. Your first value fits a tax cut. Use the direct spending multiplier and work back from 60.';
    return '';
  }
  function moved(g,v) {
    const delta=v.endsWith('right')?20:-20;
    return model(g.d+(v.startsWith('AD')?delta:0),g.s+(v.startsWith('SRAS')?delta:0),g.l+(v.startsWith('LRAS')?delta:0));
  }
  function diagnose(q,v) {
    if (q.type!=='shift') return '';
    const curve=v.split(' ')[0], target=q.answer.split(' ')[0];
    if (curve===target) {
      if (curve==='LRAS') return 'You picked the capacity line. Check whether productive capacity grew or shrank.';
      if (curve==='AD') return 'You picked demand. Check which direction spending moved at the old price level.';
      return 'You picked short-run supply. At the old selling price, did costs make production more or less attractive?';
    }
    if (q.graph.d!==0 && target==='SRAS') return 'Your move changes '+curve+'. The prompt holds demand and capacity fixed. Trace wages and costs.';
    if (curve==='LRAS') return 'You moved potential output. Did resources, technology or sustainable capacity change?';
    if (target==='LRAS') return 'You moved a short-run curve. This task isolates sustainable output.';
    if (q.label==='Recognize the shock') return 'Compare the dot’s new position with the starting point. Both output and the price level need to rise.';
    return curve==='AD'?'You changed spending. Was the first change in purchasing plans or in costs per unit?':'You changed production costs. Check whether buyers or producers changed their plans first.';
  }

  function draw(box,g,old=null,desc='AD–AS diagram') {
    box.replaceChildren();
    const fig=el('div','','figure',box);
    const ns='http://www.w3.org/2000/svg';
    function svgEl(tag,attrs,p) {
      const v=document.createElementNS(ns,tag);
      for (const [k,val] of Object.entries(attrs)) v.setAttribute(k,String(val));
      p.append(v);return v;
    }
    const svg=svgEl('svg',{viewBox:'0 0 364 256',role:'img','aria-label':desc+'. '+describe(g)+' AD slopes down, SRAS slopes up and LRAS is vertical.'},fig);
    const x=n=>40+3.8*(n-60), y=n=>224-2.4*(n-60);
    const axis='#456166',ad='#275bb6',sr='#b0520c',lr='#754594',ink='#153435';
    const line=(x1,y1,x2,y2,color,w=1,dash='',opacity=1)=>svgEl('line',{x1,y1,x2,y2,stroke:color,'stroke-width':w,'stroke-linecap':'round','stroke-dasharray':dash||'none',opacity},svg);
    const label=(u,v,t,fill=axis,anchor='middle')=>{
      const a=svgEl('text',{x:u,y:v,fill,'text-anchor':anchor,stroke:'#f7faf9','stroke-width':4,'paint-order':'stroke'},svg);
      a.textContent=t;return a;
    };
    for (let i=70;i<=140;i+=10) {
      line(x(i),32,x(i),224,'#e2ebe9');
      line(40,y(i),344,y(i),'#e2ebe9');
    }
    line(40,25,40,224,axis,1.5);line(40,224,350,224,axis,1.5);
    label(4,17,'Price level',axis,'start');label(355,250,'Real GDP',axis,'end');
    function curves(a,shadow) {
      const l=Math.max(60,60+a.d),r=Math.min(140,140+a.d);
      const m=Math.max(60,60+a.s),n=Math.min(140,140+a.s);
      const style=shadow?[2,'5 5',.53]:[2.7,'',1];
      if (!shadow||a.d!==g.d) line(x(l),y(200+a.d-l),x(r),y(200+a.d-r),ad,...style);
      if (!shadow||a.s!==g.s) line(x(m),y(m-a.s),x(n),y(n-a.s),sr,...style);
      if (!shadow||a.l!==g.l) line(x(a.f),32,x(a.f),224,lr,...style);
      if (!shadow) {
        label(x(l)+5,y(200+a.d-l)+22,'AD',ad,'start');
        label(x(n)-1,y(n-a.s)+23,'SRAS',sr,'end');
        label(x(a.f),23,'LRAS',lr);
      }
    }
    if(old) curves(old,true);
    curves(g,false);
    line(40,y(g.p),x(g.y),y(g.p),axis,1.5,'3 4');
    line(x(g.y),y(g.p),x(g.y),224,axis,1.5,'3 4');
    label(31,y(g.p)+4,g.p,ink,'end');
    label(x(g.y),241,g.y,ink);
    if (Math.abs(g.f-g.y)>=8) label(x(g.f),241,g.f,lr);
    if (old && (old.y!==g.y || old.p!==g.p)) svgEl('circle',{cx:x(old.y),cy:y(old.p),r:5,fill:'#fff',stroke:axis,'stroke-width':1.8},svg);
    svgEl('circle',{cx:x(g.y),cy:y(g.p),r:6,fill:ink,stroke:'#fff','stroke-width':2.2},svg);
    const caption=el('div','','spread short',fig);
    el('span',old?'Dashed curve = before':'●  Current equilibrium','',caption);
    el('span','Potential GDP = '+g.f,'',caption);
  }
  function shiftTask(q,r,box,locked,onChange) {
    const field=el('div','','graphLayout',box);
    const fig=el('div','','',field);
    const controls=el('div','','shifts',field);
    const message=el('div','','small',box);
    message.setAttribute('aria-live','polite');
    message.style.marginTop='10px';
    const choices=[];
    function paint() {
      const g=r.draft ? moved(q.graph,r.draft) : q.graph;
      draw(fig,g,r.draft?q.graph:null);
      choices.forEach((b,i)=>press(b,q.options[i]===r.draft));
      message.textContent=r.draft?'Your move · '+r.draft+'   /   Real GDP '+g.y+'   /   Price level '+g.p:'Choose a shift to preview what happens. You can change it before checking.';
    }
    let pair;
    for (const [i,v] of q.options.entries()) {
      if (i%2===0) pair=el('div','','shiftPair',controls);
      const b=btn(i%2?v+' →':'← '+v,()=>{r.draft=v;onChange();paint()},'',pair);
      b.setAttribute('aria-label',v);
      b.disabled=locked;choices.push(b);
    }
    paint();
  }
  function solution(box,q) {
    const fig=el('div','','',box);
    draw(fig,moved(q.graph,q.answer),q.graph,'Worked graph');
  }
  function lab(box) {
    el('p','Try a demand or cost shock. Predict where the dot will land, then move one slider. Potential GDP stays at 100.','small',box);
    const fig=el('div','','',box);
    const details=el('div','','tip',box);
    details.setAttribute('aria-live','polite');
    const inputs=[];
    for(const line of ['AD','SRAS']){
      const field=el('label','','labRange',box);
      el('strong',line,'',field);
      const control=el('input',undefined,'',field);
      control.type='range';control.min=-20;control.max=20;control.step=4;control.value=0;
      const out=el('span','','small',field);
      control.oninput=()=>update(false);
      inputs.push({control,out});
    }
    const row=el('div','','row',box);
    btn('Let wages adjust',()=>{inputs[1].control.value=-Number(inputs[0].control.value);update(true)},'primary',row);
    btn('Reset graph',()=>{inputs.forEach(o=>o.control.value=0);update(false)},'',row);
    el('p','Left means less at each price level. Right means more. The lines use illustrative index values. Only AD and short-run costs change here.','small',box);
    let last=model();
    function update(adjust) {
      const [d,s]=inputs.map(({control,out})=>{
        const value=Number(control.value);
        out.textContent=value===0?'Base':Math.abs(value)+(value>0?' →':' ←');
        control.setAttribute('aria-valuetext',value===0?'Original':Math.abs(value)+(value>0?' right':' left'));
        return value;
      });
      const g=model(d,s);
      const before=adjust?last:model();
      draw(fig,g,g.s!==before.s||g.d!==before.d?before:null);
      details.replaceChildren();
      el('strong','GDP '+g.y+'   ·   Price level '+g.p+'   ·   Gap '+(g.y>100?'+':'')+(g.y-100),'',details);
      let text=g.y<100?'Recessionary gap. Unemployment is above its natural rate. Wages face downward pressure.':
        g.y>100?'Inflationary gap. Unemployment is below its natural rate. Wages face upward pressure.':
        'Full employment. All three curves meet. Unemployment is at its natural rate.';
      if (adjust && last.y!==100) text=(last.y<100?'Falling nominal wages lower costs, shifting SRAS right. ':'Rising nominal wages raise costs, shifting SRAS left. ')+'Output returns to potential. Demand stays where you set it.';
      el('p',text,'small',details);last=g;
    }
    update(false);
  }

  function money(box) {
    el('p','Choose a gap. Try to bring output back to potential with one policy change. Predict the amount before moving the slider.','small',box);
    const fields=el('div','','row',box);
    function menu(title,options) {
      const row=el('label','','stack',fields);row.style.gap='4px';
      el('strong',title,'small',row);
      const select=el('select',undefined,'',row);
      options.forEach(([val,name])=>{const o=el('option',name,'',select);o.value=val});
      select.onchange=paint;return select;
    }
    const gap=menu('Starting output',[[-60,'$60B below potential'],[60,'$60B above potential']]);
    const tool=menu('Policy tool',[['g','Purchases'],['t','Lump-sum taxes'],['b','Transfers']]);
    const mpc=menu('MPC',[[0.75,'0.75'],[0.8,'0.80'],[0.6,'0.60'],[0.5,'0.50']]);
    const field=el('label','','stack',box);field.style.gap='5px';
    const label=el('strong','','',field);
    const slider=el('input',undefined,'',field);slider.type='range';slider.min=-60;slider.max=60;slider.step=1;slider.value=0;
    slider.setAttribute('aria-label','Policy change in billions');slider.oninput=paint;
    const row=el('div','','spread',box);
    el('span','← Cut $60B','small',row);
    btn('Reset change',()=>{slider.value=0;paint()},'quiet',row);
    el('span','Raise $60B →','small',row);
    const results=el('div','','tip',box);results.setAttribute('aria-live','polite');
    const guide=el('details','','',box);
    el('summary','Trace the spending rounds','',guide);
    const rounds=el('div','','stack',guide);
    const info=el('p','Simple fixed-price model. No other spending changes, imports or offsetting effects. Amounts in billions. ','small',box);
    const src=el('a','How the multipliers work','',info);
    src.href='https://www.ncert.nic.in/textbook/pdf/leec105.pdf#page=13';src.target='_blank';src.rel='noopener noreferrer';
    function paint(){
      const c=Number(mpc.value),n=Number(slider.value),start=Number(gap.value);
      const coeff=tool.value==='g'?1:tool.value==='t'?-c:c;
      const first=n*coeff,k=coeff/(1-c),change=n*k,end=start+change;
      const money=x=>(x<-.00001?'−':x>.00001?'+':'')+'$'+Number(Math.abs(x).toFixed(3))+'B';
      label.textContent=tool.selectedOptions[0].textContent+' · '+money(n);
      slider.setAttribute('aria-valuetext',money(n));
      results.replaceChildren();
      el('strong',Math.abs(end)<.00001?'Gap closed · full employment':money(end)+' gap · '+(end<0?'below':'above')+' potential','',results);
      el('span','First round '+money(first)+'   ·   Total GDP change '+money(change),'',results);
      const comparison=Math.abs(end)<.00001?'Keep the same amount and switch tools. Which policy has the largest first round?':
        n===0?'Start by choosing whether GDP needs to rise or fall.':start*change>0?'The change pushes GDP farther from potential. Try the opposite direction.':
        start*end<0?'The change went past potential. Try a smaller amount.':'You moved GDP toward potential. Try increasing the size of this change.';
      el('p',comparison,'small',results);
      rounds.replaceChildren();
      el('p',tool.value==='g'?'A purchase directly raises or lowers spending by the full amount.':tool.value==='t'?'Taxes move disposable income in the opposite direction. Households spend the MPC share of that income change.':'Transfers change disposable income in the same direction. Households spend the MPC share.','',rounds);
      el('p','First three rounds · '+[first,first*c,first*c*c].map(money).join(' → ')+' → …','',rounds);
      const top=tool.value==='g'?'1':tool.value==='t'?'−MPC':'MPC';
      el('p','Multiplier = '+top+' ÷ (1 − MPC) = '+Number(k.toFixed(3))+'. Total GDP change = '+money(n)+' × '+Number(k.toFixed(3))+' = '+money(change)+'.','',rounds);
    }
    paint();
  }

  const caseText='The economy of Arbor began at full employment. A fall in consumer confidence leaves real GDP at $720 billion. Potential GDP is $800 billion. MPC is 0.8. Assume no change in productive capacity.';
  const parts=[
    ['Draw and label AD, SRAS and LRAS. Show the starting equilibrium and the immediate effect of the fall in confidence.','Label the price level vertically and real GDP horizontally. Start where all three curves meet at 800. Shift AD left. Mark the lower price level and lower real GDP of 720 at the new intersection of AD and SRAS.'],
    ['Name and measure the gap. How does unemployment compare with its natural rate?','The recessionary gap is $80 billion. The signed gap is 720 − 800 = −80. Unemployment is above the natural rate.'],
    ['Using the simple fixed-price multiplier model, find the increase in government purchases needed to close the gap. Show the calculation.','MPS = 0.2, so the spending multiplier is 1 ÷ 0.2 = 5. Increase government purchases by $80 billion ÷ 5 = $16 billion.'],
    ['Suppose only lump-sum taxes can change instead. Calculate the change under the same assumptions. Explain why its size differs.','The tax multiplier is −0.8 ÷ 0.2 = −4. Solve 80 ÷ (−4) = −20. Cut taxes by $20 billion. Households spend only 80% of the tax cut initially, while each dollar of purchases enters demand directly.'],
    ['Assume no new policy and unchanged AD. Explain the long-run wage adjustment and show the new equilibrium on your graph.','High unemployment puts downward pressure on nominal wages. Lower costs move SRAS right. Real GDP returns to 800, the price level falls further and unemployment returns to its natural rate.'],
    ['Identify one automatic stabilizer and explain how it cushions the original fall in spending.','For example, income tax collections fall under existing rules as incomes fall. Disposable income falls by less, cushioning consumption. Higher unemployment transfers under existing eligibility rules also work.']
  ];
  let written='',revealed=false,ticks=new Set();
  const hasWriting=()=>!!(written.trim()||revealed);
  const writingSummary=()=>revealed?ticks.size+' of '+parts.length+' self-checked':written.trim()?'Draft in progress':'No draft yet';
  const exportWriting=()=>({written,revealed,ticks:[...ticks]});
  function importWriting(data) {
    if(typeof data?.written!=='string'||typeof data.revealed!=='boolean'||!Array.isArray(data.ticks)||
       !data.ticks.every(n=>Number.isInteger(n)&&n>=0&&n<parts.length)) throw Error('Invalid written response');
    written=data.written;revealed=data.revealed;ticks=new Set(data.ticks);
  }
  const writtenNote=()=>[caseText,...parts.map((p,i)=>String.fromCharCode(65+i)+'. '+p[0]),'My written attempt — '+(written||'On paper'),revealed?'Model answer viewed. Parts I marked complete — '+[...ticks].map(i=>String.fromCharCode(65+i)).join(', '):'No model answer viewed.'].join('\n');
  function frq() {
    $('subhead').textContent='Written practice  /  Original problem';
    btn('Back to practice',()=>go(current),'quiet',$('settings'));
    const p=$('problem');
    el('h2','A drop in confidence','',p);
    el('p',caseText,'frqCase',p);
    el('p','Draw the graph on paper. Write your reasoning here or work through it with a partner. Compare with the self-check when ready.','small',p);
    parts.forEach(([task],i)=>el('p',String.fromCharCode(65+i)+'.  '+task,'',p));
    const response=el('textarea','','',$('work'));
    response.placeholder='A. My graph shows…';response.rows=6;response.value=written;
    response.setAttribute('aria-label','Your free response');
    response.oninput=()=>written=response.value;
    function rubric() {
      const n=$('notice');n.replaceChildren();
      const list=el('div','','stack',n);
      el('h3','Check your reasoning','',list);
      el('p','Mark a part when your work includes the reasoning. These checks are yours. The page does not grade your writing.','small',list);
      const count=el('strong','','goodText',list);
      const update=()=>count.textContent=ticks.size+' of '+parts.length+' parts self-checked';
      parts.forEach(([,answer],i)=>{
        const f=el('label','','check',list);
        const tick=el('input',undefined,'',f);tick.type='checkbox';tick.checked=ticks.has(i);
        tick.onchange=()=>{tick.checked?ticks.add(i):ticks.delete(i);update()};
        el('span',String.fromCharCode(65+i)+'.  '+answer,'',f);
      });
      update();
    }
    if (revealed) rubric();
    btn('Get chat note',()=>historyDialog(true),'quiet',$('actions'));
    btn('See recap',recap,'',$('actions'));
    if(!revealed) btn('Compare my work',e=>{revealed=true;e.currentTarget.remove();rubric();$('notice').scrollIntoView({block:'start'})},'primary',$('actions'));
  }
  function credit(foot) {
    el('span','  ·  Original questions aligned with the ','',foot);
    const a=el('a','College Board Unit 3 framework','',foot);
    a.href='https://apcentral.collegeboard.org/media/pdf/ap-macroeconomics-course-and-exam-description.pdf#page=62';
    a.target='_blank';a.rel='noopener noreferrer';
    el('span','.','',foot);
  }
  return {title:'National income & prices',eyebrow:'AP Macroeconomics   /   Unit 3',themes:['Everyday','Gaming','Sports'],
    steps,topics,scan,start:topics[0].ids[0],shift:shiftTask,diagnose,probe,contrast,draw,solution,lab,money,frq,credit,writtenNote,
    hasWriting,writingSummary,exportWriting,importWriting,
    reset(){written='';revealed=false;ticks.clear()}};
})();
