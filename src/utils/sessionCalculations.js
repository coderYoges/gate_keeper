export function getRouletteInvestment(playedGames) {
  return playedGames.reduce((total, game) => {
    const amount = Number(game.amount)
    return Number.isFinite(amount) && amount > 0 ? total + amount : total
  }, 0)
}

export function getGameReturnedAmount(game) {
  if (
    game.gameType !== 'roulette'
    || game.finalBalance === ''
    || game.finalBalance === null
    || game.finalBalance === undefined
    || game.startingBalance === ''
    || game.startingBalance === null
    || game.startingBalance === undefined
  ) return 0

  const finalBalance = Number(game.finalBalance)
  const startingBalance = Number(game.startingBalance)
  if (!Number.isFinite(finalBalance) || !Number.isFinite(startingBalance)) return 0

  return Math.max(0, finalBalance - startingBalance + getRouletteInvestment(game.playedGames || []))
}

export function getTotalReturnedAmount(games) {
  return games.reduce((total, game) => total + getGameReturnedAmount(game), 0)
}
