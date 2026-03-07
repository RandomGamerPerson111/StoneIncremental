"use strict";

const updateinterval = 50

let Au = 1
let temp = 0
let temp2 = 0
let temp3 = 0

const baseplayer = {
  Stone: new Decimal(0),
  SPS: new Decimal(0),
  Magma: new Decimal(0),
  MagmaToGain: new Decimal(0),
  MagmaUnlocked: 0,
  CStone: new Decimal(0),
  CSG: new Decimal(0),
  CSU: 0,
  MineTier: 0,
  MTU: 0,
  LavaUnlocked: 0,
  Lava: new Decimal(0),
  LPS: new Decimal(0),
  MTR: 0, //mine tier requirements
  FM: new Decimal(1),
  FS: new Decimal(0),
  FC: new Decimal(0),
  FCtoGain: new Decimal(0),
  FCcost: new Decimal(10),
  FCboost: new Decimal(1),
  FStoGain: 0,
  FScost: new Decimal(2),
  FSU: 0,
  StMlt: { // A list of stone multipliers
    Magma: new Decimal(1),
    Total: new Decimal(1),
	CStone: new Decimal(1),
	MT: new Decimal(1),
	SBUno: new Decimal(1),
	LvMlt: new Decimal(1),
	FMPow: new Decimal(1)
  },
  MgMlt: {
	MT: new Decimal(1),
	Total: new Decimal(1),
	SBDos: new Decimal(1),
    MPSP: new Decimal(1),
	LvMlt: new Decimal(1),
	FMmult: new Decimal(1),
  },
  CSMlt: {
	MT: new Decimal(1),
	Total: new Decimal(1),
	SBTres: new Decimal(1),
	Req: new Decimal(10000)
  },
  SB: {
	Uno: {Amount: new Decimal(0), Cost: new Decimal(10)},
	Dos: {Amount: new Decimal(0), Cost: new Decimal(5000)},
	Tres: {Amount: new Decimal(0), Cost: new Decimal(500)},
	Quatro: {Amount: new Decimal(0), Cost: new Decimal(10000)},
	FMpow: new Decimal(1)
  },
  AuMlt: {
	Rate: new Decimal(1),
	SBQuatro: new Decimal(1),
	Pow: new Decimal(1)
  },
  FmMlt: {
	Pow: new Decimal(1.01),
	FSpow: new Decimal(0)
  },
  FsMlt: {
	Rate: new Decimal(2),
	Base: new Decimal(2),
  }
}

var player = baseplayer
var gamepower = 1


function round2(input) {
  return String(Math.round(input*100)/100)
}

function increaseSPS() {
  player.SPS = player.SPS.plus(player.StMlt.Total)
}

function magmareset() {
  if (player.MagmaToGain === 0) {return;}
  player.Magma = player.Magma.add(player.MagmaToGain)
  player.SPS = new Decimal(0)
  player.Stone = new Decimal(0)
  player.Lava = new Decimal(0)
}

function compressreset() {
  if (player.CSU === 0 || player.CSG === 0) {return;}
  player.Stone = new Decimal(0)
  player.SPS = new Decimal(0)
  player.CStone = player.CStone.add(player.CSG)
}

function tierreset() {
	if (player.MineTier === 4) {return;}
	if ((player.MineTier === 0 && player.Stone.gte(25000) && player.Magma >= 15) || (player.MineTier === 1 && player.Stone.gte(1e9) && player.Magma >= 1e4) || (player.MineTier === 2 && player.Stone.gte(1e12) && player.Magma >= 1e7) || (player.MineTier === 3 && player.Stone.gte(1e16) && player.Magma >= 1e12)) {
		player.MineTier += 1
		player.Stone = new Decimal(0)
		player.SPS = new Decimal(0)
		player.Magma = new Decimal(0)
		player.CStone = new Decimal(0)
		player.MagmaUnlocked = 0
		player.SB.Uno.Amount = new Decimal(0)
		player.SB.Dos.Amount = new Decimal(0)
		player.SB.Tres.Amount = new Decimal(0)
		player.SB.Quatro.Amount = new Decimal(0)
		player.CSU = 0
	    player.Lava = new Decimal(0)
	}
}

function FMgain() {
  if (player.MineTier >= 4) {
	console.log("FM gain")

	player.FM = player.FM.times(player.FmMlt.Pow)
	player.FmMlt.Pow = player.FmMlt.Pow.plus(player.FmMlt.FSpow)
  }
}

function FSgain() {
  if (player.MineTier >= 4) {
	console.log("FS gain")
	//console.log(decformat(player.FStoGain))
	//console.log(decformat(player.FScost))

	player.FS = player.FS.plus(player.FStoGain)
	player.FM = player.FM.div(player.FScost)
	player.FStoGain = new Decimal(0)
	player.FScost = new Decimal(1)
  }
}

function FCgain() {
  if (player.MineTier >= 4) {
	console.log("FC gain")
	//console.log(decformat(player.FCtoGain))
	//console.log(decformat(player.FCcost))

	player.FC = player.FC.plus(player.FCtoGain)
	player.FM = player.FM.div(player.FCcost)
	player.FCtoGain = new Decimal(0)
	player.FCcost = new Decimal(1)
  }
}

function switchTabs(tab) {
  switch(tab) {
    case 1:
	  document.getElementById('Tab1').style.display = 'block'
	  document.getElementById('Tab2').style.display = 'none'
	  document.getElementById('Tab3').style.display = 'none'
	  document.getElementById('Tab4').style.display = 'none'
	  break;
	case 2:
	  document.getElementById('Tab1').style.display = 'none'
	  document.getElementById('Tab2').style.display = 'block'
	  document.getElementById('Tab3').style.display = 'none'
	  document.getElementById('Tab4').style.display = 'none'
	  break;
	case 3:
	  document.getElementById('Tab1').style.display = 'none'
	  document.getElementById('Tab2').style.display = 'none'
	  document.getElementById('Tab3').style.display = 'block'
	  document.getElementById('Tab4').style.display = 'none'
	  break;
	case 4:
	  document.getElementById('Tab1').style.display = 'none'
	  document.getElementById('Tab2').style.display = 'none'
	  document.getElementById('Tab3').style.display = 'none'
	  document.getElementById('Tab4').style.display = 'block'
	  break;
  }
}


function runchecks() {
  if (player.MagmaUnlocked === 0 && player.Stone.gte(25)) {player.MagmaUnlocked = 1}
  if (player.MagmaUnlocked === 0) {document.getElementById("MagmaTab").style.display = 'none'} else {document.getElementById("MagmaTab").style.display = 'inline'}
	
  if (player.CSU === 0 && player.Stone.gte(5000)) {player.CSU = 1}
  if (player.CSU === 0) {document.getElementById("CSinfo").style.display = 'none'} else {document.getElementById("CSinfo").style.display = 'inline'}

  if (player.MTU === 0 && player.Stone.gte(15000) && player.Magma >= 10) {player.MTU = 1}
  if (player.MTU === 0) {document.getElementById("TierTab").style.display = 'none'} else {document.getElementById("TierTab").style.display = 'inline'}

  if (player.LavaUnlocked === 0 && player.MineTier >= 3 && player.MagmaUnlocked === 1) {player.LavaUnlocked = 1}
  if (player.LavaUnlocked === 0) {document.getElementById("LavaTab").style.display = 'none'} else {document.getElementById("LavaTab").style.display = 'inline'}

  if (player.FSU === 0 && player.FM.gte(1.4)) {player.FSU = 1}
  if (player.FSU === 0) {document.getElementById("FractalShardTab").style.display = 'none'} else {document.getElementById("FractalShardTab").style.display = 'inline'}





	if (player.MagmaUnlocked === 1) {document.getElementById("InfoMagma").style.display = 'block'} else {document.getElementById("InfoMagma").style.display = 'none'}
	if (player.CSU === 1) {document.getElementById("InfoCStone").style.display = 'block'} else {document.getElementById("InfoCStone").style.display = 'none'}
	if (player.MTU === 1) {document.getElementById("InfoMT").style.display = 'block'} else {document.getElementById("InfoMT").style.display = 'none'}
	if (player.LavaUnlocked === 1) {document.getElementById("InfoLava").style.display = 'block'} else {document.getElementById("InfoLava").style.display = 'none'}
	if (player.MineTier >= 4) {document.getElementById("InfoFM").style.display = 'block'} else {document.getElementById("InfoFM").style.display = 'none'}
}

function buystonebuyable(n) {
	if (n === 1) {
		if (player.Stone.gte(new Decimal(player.SB.Uno.Cost))) {
		  player.SB.Uno.Amount = player.SB.Uno.Amount.add(new Decimal(1))
		  player.Stone = player.Stone.minus(new Decimal(player.SB.Uno.Cost))
		}
	}
	else if (n === 2) {
        if (player.Stone.gte(new Decimal(player.SB.Dos.Cost)) && player.SB.Dos.Amount < 9) {
		  player.SB.Dos.Amount = player.SB.Dos.Amount.add(new Decimal(1))
		  player.Stone = player.Stone.minus(new Decimal(player.SB.Dos.Cost))
		}
	}
	else if (n === 3) {
		if (player.Stone.gte(new Decimal(player.SB.Tres.Cost))) {
		  player.SB.Tres.Amount = player.SB.Tres.Amount.add(new Decimal(1))
		  player.Stone = player.Stone.minus(new Decimal(player.SB.Tres.Cost))
		}
	}
	else if (n === 4) {
		if (player.Stone.gte(new Decimal(player.SB.Quatro.Cost)) && player.SB.Quatro.Amount < 5) {
		  player.SB.Quatro.Amount = player.SB.Quatro.Amount.add(new Decimal(1))
		  player.Stone = player.Stone.minus(new Decimal(player.SB.Quatro.Cost))
		}
	}
}

function update() {

	
  switch (player.MineTier) {
	case 0:
	  player.StMlt.MT = new Decimal(1)
	  player.MgMlt.MT = new Decimal(1)
	  player.CSMlt.MT = new Decimal(1)
	  player.MTR = "25K stone and 20 magma"
	  document.getElementById("MT0").style.display = 'inline'
	  document.getElementById("MT1").style.display = 'none'
	  document.getElementById("MT2").style.display = 'none'
	  document.getElementById("MT3").style.display = 'none'
	  document.getElementById("MT4").style.display = 'none'
	  document.getElementById('MT1SU').style.display = 'none'
	  document.getElementById('MT2SU').style.display = 'none'
	  document.getElementById('FractalTab').style.display = 'none'
	  break;
	case 1:
	  player.StMlt.MT = new Decimal(10)
	  player.MgMlt.MT = new Decimal(2)
	  player.CSMlt.MT = new Decimal(1)
	  player.MTR = "1B stone and 10K magma"
	  document.getElementById("MT0").style.display = 'none'
	  document.getElementById("MT1").style.display = 'inline'
	  document.getElementById("MT2").style.display = 'none'
	  document.getElementById("MT3").style.display = 'none'
	  document.getElementById("MT4").style.display = 'none'
	  document.getElementById('MT1SU').style.display = 'block'
   	  document.getElementById('MT2SU').style.display = 'none'
	  document.getElementById('FractalTab').style.display = 'none'
	  break;
    case 2:
	  player.StMlt.MT = new Decimal(100)
	  player.MgMlt.MT = new Decimal(5)
	  player.CSMlt.MT = new Decimal(2)
	  player.MTR = "1T stone and 10M magma"
	  document.getElementById("MT0").style.display = 'none'
	  document.getElementById("MT1").style.display = 'none'
	  document.getElementById("MT2").style.display = 'inline'
	  document.getElementById("MT3").style.display = 'none'
	  document.getElementById("MT4").style.display = 'none'
	  document.getElementById('MT1SU').style.display = 'block'
	  document.getElementById('MT2SU').style.display = 'block'
	  document.getElementById('FractalTab').style.display = 'none'
	  break;
    case 3:
	  player.StMlt.MT = new Decimal(1000)
	  player.MgMlt.MT = new Decimal(25)
	  player.CSMlt.MT = new Decimal(4)
	  player.MTR = "10Qa stone 1T magma"
	  document.getElementById("MT0").style.display = 'none'
	  document.getElementById("MT1").style.display = 'none'
	  document.getElementById("MT2").style.display = 'none'
	  document.getElementById("MT3").style.display = 'inline'
	  document.getElementById("MT4").style.display = 'none'
	  document.getElementById('MT1SU').style.display = 'block'
	  document.getElementById('MT2SU').style.display = 'block'
	  document.getElementById('FractalTab').style.display = 'none'
	  break;
	case 4:
	  player.StMlt.MT = new Decimal(10000)
	  player.MgMlt.MT = new Decimal(125)
	  player.CSMlt.MT = new Decimal(8)
	  player.MTR = "Not defined yet"
	  document.getElementById("MT0").style.display = 'none'
	  document.getElementById("MT1").style.display = 'none'
	  document.getElementById("MT2").style.display = 'none'
	  document.getElementById("MT3").style.display = 'none'
	  document.getElementById("MT4").style.display = 'inline'
	  document.getElementById('MT1SU').style.display = 'block'
	  document.getElementById('MT2SU').style.display = 'block'
	  document.getElementById('FractalTab').style.display = 'inline'
	  break;
	

  }
	
	
  player.StMlt.Magma = new Decimal(Math.log(player.Magma + 1)).pow(2).plus(1)
  player.StMlt.CStone = new Decimal(Math.log(player.CStone + 1)).plus(1)
  
  player.CSG = player.Stone.div(player.CSMlt.Req).times(player.CSMlt.Total).floor()
  if ((player.Stone).gte(100)) {player.MagmaToGain = (((player.Stone.div(250)).sqrt()).times(player.MgMlt.Total)).floor()} else {player.MagmaToGain = new Decimal(0)}


  player.FStoGain = affordgeosxpupg(player.FM, player.FS, player.FsMlt.Rate, player.FsMlt.Base, new Decimal(1), new Decimal(1))
  player.FScost = costgeosxpupg(player.FStoGain, player.FS, player.FsMlt.Rate, player.FsMlt.Base, new Decimal(1), new Decimal(1))
  player.FCtoGain = affordgeosxpupg(player.FM, player.FC, new Decimal(2), new Decimal(10), new Decimal(1), new Decimal(1))
  player.FCcost = costgeosxpupg(player.FCtoGain, player.FC, new Decimal(2), new Decimal(10), new Decimal(1), new Decimal(1))

  player.FmMlt.FSpow = player.FS.times(0.001)


	player.SB.Uno.Cost = new Decimal(10).times(new Decimal(1.5).pow(player.SB.Uno.Amount)).pow(player.SB.FMpow)
	player.StMlt.SBUno = new Decimal(1).plus(player.SB.Uno.Amount)
	player.SB.Dos.Cost = new Decimal(5000).times(new Decimal(2).pow(player.SB.Dos.Amount)).pow(player.SB.FMpow)
	player.CSMlt.SBDos = new Decimal(1000).times(player.SB.Dos.Amount)
	player.SB.Tres.Cost = new Decimal(500).times(new Decimal(1.5).pow(player.SB.Tres.Amount)).pow(player.SB.FMpow)
	player.MgMlt.SBTres = new Decimal(1).plus(new Decimal(player.SB.Tres.Amount).div(10))
	player.SB.Quatro.Cost = new Decimal(50000).times(new Decimal(5).pow(player.SB.Quatro.Amount)).pow(player.SB.FMpow)
  player.AuMlt.SBQuatro = new Decimal(2).pow(player.SB.Quatro.Amount)


  player.StMlt.Total = (player.StMlt.Magma.times(player.StMlt.CStone).times(player.StMlt.MT).times(gamepower).times(player.StMlt.SBUno).times(player.StMlt.LvMlt)).pow(player.StMlt.FMPow)
  player.MgMlt.Total = new Decimal(player.MgMlt.MT).times(gamepower).times(player.MgMlt.SBTres).times(player.MgMlt.LvMlt).times(player.MgMlt.FMmult)
  player.CSMlt.Total = new Decimal(player.CSMlt.MT).times(gamepower)
  player.CSMlt.Req = new Decimal(10000).minus(player.CSMlt.SBDos)
  player.AuMlt.Rate = player.AuMlt.SBQuatro
  player.StMlt.LvMlt = new Decimal(Math.log(player.Lava+1)).pow(2).plus(1)
  player.MgMlt.LvMlt = new Decimal(Math.log(player.Lava+1)).plus(1)
  player.MgMlt.MPSP = new Decimal(Math.log(player.Lava+1)).div(10)
  player.StMlt.FMPow = player.FM.log10().root(5).div(100).plus(1)
  player.SB.FMpow = player.FM.log10().root(5).div(player.FM.log10().root(5).plus(100)).minus(1).times(-1)
  player.MgMlt.FMmult = new Decimal(1).plus(player.FM.log10().pow(2))

  player.FCboost = new Decimal(0.9).pow(player.FC)
  player.FsMlt.Rate = new Decimal(1).plus(player.FCboost)
  player.FsMlt.Base = new Decimal(1).plus(player.FCboost)

  if (player.LavaUnlocked === 1) {player.Magma = player.Magma.add(new Decimal(player.MagmaToGain).times(player.MgMlt.MPSP).div(100))}


	
  Au += updateinterval
  if (Au >= new Decimal(32).times(updateinterval).div(player.AuMlt.Rate).toNumber() && player.MineTier >= 2) {
	player.SPS = player.SPS.plus(player.StMlt.Total)
	Au = 1
  }
	

	
	

document.addEventListener('keydown', function(event) {
  if (event.shiftKey) {
    document.getElementById("Hshift1").style.display = 'none'
	document.getElementById("Hshift2").style.display = 'none'
	document.getElementById("Hshift3").style.display = 'none'
	document.getElementById("Hshift4").style.display = 'none'
	document.getElementById("Sshift1").style.display = 'inline'
	document.getElementById("Sshift2").style.display = 'inline'
	document.getElementById("Sshift3").style.display = 'inline'
	document.getElementById("Sshift4").style.display = 'inline'
  } else if (event.ctrlKey) {
    document.getElementById("Sshift1").style.display = 'none'
	document.getElementById("Sshift2").style.display = 'none'
	document.getElementById("Sshift3").style.display = 'none'
	document.getElementById("Sshift4").style.display = 'none'
	document.getElementById("Hshift1").style.display = 'inline'
	document.getElementById("Hshift2").style.display = 'inline'
	document.getElementById("Hshift3").style.display = 'inline'
	document.getElementById("Hshift4").style.display = 'inline'
  }
});




	if (player.SB.Dos.Amount >= 9) {document.getElementById('Hs2').textContent = 'Max level reached'; document.getElementById('SU2S').style.display = 'none'}
	else {document.getElementById('Hs2').textContent = 'Decrease cost of compressed stone, cost:'; document.getElementById('SU2S').style.display = 'inline'}
	if (player.SB.Quatro.Amount >= 5) {document.getElementById('Hs4').textContent = 'Max level reached'; document.getElementById('SU4S').style.display = 'none'}
	else {document.getElementById('Hs4').textContent = 'Doubles autoclick rate, cost:'; document.getElementById('SU4S').style.display = 'inline'}


  player.LPS = player.Magma.root(3).floor()


	
  player.Stone = player.Stone.plus(player.SPS.div(1000/updateinterval))
  if (player.LavaUnlocked === 1) {player.Lava = player.Lava.add(player.LPS.div(1000/updateinterval))}

  
  document.getElementById("stone").textContent = decformat(player.Stone) || "Error stone didn't load"
  document.getElementById("magma").textContent = decformat(new Decimal(player.Magma)) ||"Error magma didn't load"
  document.getElementById("SPS").textContent = decformat(player.SPS) || "Error SPS didn't load"
  document.getElementById("CStone").textContent = decformat(new Decimal(player.CStone)) ||"Error CStone didn't load"
  document.getElementById("SU1S").textContent = decformat(player.SB.Uno.Cost) ||"Error SU1 didn't load"
  document.getElementById("SU2S").textContent = decformat(player.SB.Dos.Cost) ||"Error SU2 didn't load"
  document.getElementById("SU3S").textContent = decformat(player.SB.Tres.Cost) ||"Error SU3 didn't load"
  document.getElementById("MineTier").textContent = decformat(new Decimal(player.MineTier)) || "Error mine tier didn't load"
  document.getElementById("SU4S").textContent = decformat(player.SB.Quatro.Cost) ||"Error SU4 didn't load"
  document.getElementById("Lava").textContent = decformat(new Decimal(player.Lava)) ||"Error lava didn't load"
  document.getElementById("LPS").textContent = decformat(new Decimal(player.LPS)) ||"Error LPS didn't load"
  document.getElementById("LvStMlt").textContent = "Stone mutliplier: x" + decformat(player.StMlt.LvMlt) ||"Error LPS didn't load" 
  document.getElementById("LvMgMlt").textContent = "Magma multiplier: x" + decformat(player.MgMlt.LvMlt) ||"Error LPS didn't load"
  document.getElementById("MPSP").textContent = "Auto magma gain: " + decformat(player.MgMlt.MPSP) + "%" ||"Error LPS didn't load"
  document.getElementById("FM").textContent = decformat(player.FM) || "Error FM didn't load"
  document.getElementById("FMgain").textContent = decformat(player.FmMlt.Pow) || "Error FS didn't load"
  document.getElementById("FS").textContent = decformat(player.FS) || "Error FS didn't load"
  document.getElementById("FSboost").textContent = decformat(player.FS.times(0.001)) || "Error FS boost didn't load"
  document.getElementById("FC").textContent = decformat(player.FC) || "Error FC didn't load"
  document.getElementById("FCboost").textContent = decformat(new Decimal(1).minus(player.FCboost).times(100)) || "Error FC boost didn't load"
  document.getElementById("logFM").textContent = decformat(player.FM.log10()) || "Error FC boost didn't load"
  document.getElementById("FMboost1").textContent = decformat(player.StMlt.FMPow) || "Error magma mlt didn't load"
  document.getElementById("FMboost2").textContent = decformat(player.SB.FMpow) || "Error SB FM boost didn't load"
  document.getElementById("FMboost3").textContent = decformat(player.MgMlt.FMmult) || "Error Mg FM boost didn't load"
  


  
  if (player.MagmaToGain === 0) {document.getElementById("magmareset").textContent = "You need 250 stone to reset" || "Error MagmaGain didn't load"}
  else {document.getElementById("magmareset").textContent = "Reset for " + decformat(player.MagmaToGain) + " magma" || "Error MagmaGain didn't load"}
  if (player.CSG.eq(0)) {document.getElementById("CSbtn").textContent = "You need " + decformat(player.CSMlt.Req) + " stone to compress stone" || "Error CS didn't load"}
  else {document.getElementById("CSbtn").textContent = "Compress " + decformat(player.Stone) + " stone into " + decformat(player.CSG) + " compressed stone"|| "Error CS didn't load"}
  if (player.MineTier === 4) {document.getElementById("tierreset").textContent = "Max tier reached"}
  else if ((player.MineTier === 0 && player.Stone.gte(25000) && player.Magma >= 15) || (player.MineTier === 1 && player.Stone.gte(1e9) && player.Magma >= 1e3) || (player.MineTier === 2 && player.Stone.gte(1e12) && player.Magma >= 1e7) || (player.MineTier === 3 && player.Stone.gte(1e16) && player.Magma >= 1e12)) {document.getElementById("tierreset").textContent ="Reset to increse mine tier"}
  else {document.getElementById("tierreset").textContent = "You need " + player.MTR + " to reset"}
  if (player.FStoGain.eq(0)) {document.getElementById("FSbutton").textContent = "You need "+ decformat(costgeosxpupg(new Decimal(1), player.FS, player.FsMlt.Rate, player.FsMlt.Base, new Decimal(1), new Decimal(1))) +" fractal matter to gain fractal shards"}
  else {document.getElementById("FSbutton").textContent = "You can buy " +decformat(player.FStoGain)+ " FS for /" +decformat(player.FScost)+ " FM"}
  if (player.FCtoGain.eq(0)) {document.getElementById("FCbutton").textContent = "You need "+ decformat(costgeosxpupg(new Decimal(1), player.FC, new Decimal(2), new Decimal(10), new Decimal(1), new Decimal(1))) +" fractal matter to gain fractal shards"}
  else {document.getElementById("FCbutton").textContent = "You can buy " +decformat(player.FCtoGain)+ " FC for /" +decformat(player.FCcost)+ " FM"}



}

setInterval(update, updateinterval)
setInterval(runchecks, 500)

/*

s

p

a

c

e

r

*/

function affordgeosxpupg(currency, amount, scaler, basecost, div, root) { //this is the function used for FS, and only takes decimal inputs
  //div is a divider on the cost, while root is the root, for instance if div and root are both 2 then the cost will be divided by two and then square rooted
  if (currency.gt(0)) {
    temp = currency.pow(root)
    temp = temp.times(div)
    temp = temp.logarithm(basecost)
    temp2 = scaler.minus(1)
    temp = temp.times(temp2)
    temp2 = scaler.pow(amount)
    temp = temp.plus(temp2)
    temp = temp.log(scaler)
    temp = temp.minus(amount)
	temp = temp.floor()
    return temp.max(new Decimal(0))
  } else {return new Decimal(0)}
  
}

function costgeosxpupg(buying, amount, scaler, basecost, div, root) { //this is the function used for FS, and only takes decimal inputs
  //div is a divider on the cost, while root is the root, for instance if div and root are both 2 then the cost will be divided by two and then square rooted
    temp = buying.plus(amount)
    temp = temp.minus(1)
    temp = scaler.pow(temp)
	temp = temp.times(scaler)
	temp2 = scaler.minus(1)
    temp = temp.div(temp2)
	temp3 = amount.minus(1)
	temp3 = scaler.pow(temp3)
	temp3 = temp3.times(scaler)
	temp3 = temp3.div(temp2)
	temp = temp.minus(temp3)
	temp = basecost.pow(temp)
	temp = temp.div(div)
	temp2 = root.recip()
	temp = temp.pow(temp2)
    return temp
}

