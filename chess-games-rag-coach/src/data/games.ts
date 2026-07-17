export interface ChessGame {
  id: string;
  date: string;
  event: string;
  white: string;
  black: string;
  sharveshColor: "White" | "Black";
  sharveshResult: "Win" | "Loss" | "Draw";
  opponent: string;
  opponentRating: number;
  sharveshRating: number;
  opening: string;
  result: "1-0" | "0-1" | "1/2-1/2";
  moves: string;
  notes: string;
  summaryText: string;
  similarity?: number;
  distance?: number;
}

export const games: ChessGame[] = [
  {
    id: "game_01",
    date: "2026-03-15",
    event: "Lichess Rapid Cup",
    white: "Grandmaster_Yuri",
    black: "karatebaby",
    sharveshColor: "Black",
    sharveshResult: "Win",
    opponent: "Grandmaster_Yuri",
    opponentRating: 2280,
    sharveshRating: 2150,
    opening: "Sicilian Defense, Najdorf Variation",
    result: "0-1",
    moves: "1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3 Be7 9. Qd2 O-O 10. O-O-O Nbd7 11. g4 b5 12. g5 b4 13. Ne2 Ne8 14. f4 a5 15. f5 a4 16. Nbd4 exd4 17. Nxd4 b3 18. Kb1 bxc2+ 19. Nxc2 Bb3 20. axb3 axb3 21. Na3 Ne5 22. h4 d5 23. Qxd5 Bd6 24. g6 Qb8 25. gxf7+ Rxf7 26. Nc4 Nxc4 27. Bxc4 Ra1+ 28. Kxa1 Qa7+ 29. Kb1 Qa2+ 30. Kc1 Qa1+ 31. Kd2 Qxb2+ 32. Ke1 Bg3+ 33. Kf1 Nd6 34. Qa8+",
    notes: "An absolute masterpiece in the sharp Najdorf Sicilian. Sharvesh launched a devastating counterattack on the queenside using a temporary bishop sacrifice on b3 to break open the a-file. The thematic rook sacrifice on a1 (27... Ra1+!) forced Yuri's king into the open, leading to an unstoppable checkmating net.",
    summaryText: "Sharvesh played as Black and got a Win against opponent Grandmaster_Yuri (rating 2280). Opening: Sicilian Defense, Najdorf Variation. Result: 0-1. Moves: 1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6 6. Be3 e5 7. Nb3 Be6 8. f3 Be7 9. Qd2 O-O 10. O-O-O Nbd7 11. g4 b5 12. g5 b4 13. Ne2 Ne8 14. f4 a5 15. f5 a4 16. Nbd4 exd4 17. Nxd4 b3 18. Kb1 bxc2+ 19. Nxc2 Bb3 20. axb3 axb3 21. Na3 Ne5 22. h4 d5 23. Qxd5 Bd6 24. g6 Qb8 25. gxf7+ Rxf7 26. Nc4 Nxc4 27. Bxc4 Ra1+ 28. Kxa1 Qa7+ 29. Kb1 Qa2+ 30. Kc1 Qa1+ 31. Kd2 Qxb2+ 32. Ke1 Bg3+ 33. Kf1 Nd6 34. Qa8+. Masterful Najdorf counterattack with bishop and rook sacrifice."
  },
  {
    id: "game_02",
    date: "2026-04-10",
    event: "Chess.com Easter Classic",
    white: "karatebaby",
    black: "TacticalTornado",
    sharveshColor: "White",
    sharveshResult: "Win",
    opponent: "TacticalTornado",
    opponentRating: 2090,
    sharveshRating: 2165,
    opening: "Italian Game, Evans Gambit",
    result: "1-0",
    moves: "1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bxb4 5. c3 Ba5 6. d4 d6 7. Qb3 Qd7 8. dxe5 Bb6 9. Nbd2 Na5 10. Qc2 Nxc4 11. Nxc4 d5 12. Nxb6 axb6 13. O-O dxe4 14. Qxe4 Qf5 15. Qb4 Ne7 16. Ba3 Nc6 17. Qb2 Be6 18. Rad1 Bc4 19. Rfe1 Rd8 20. Nd4 Nxd4 21. cxd4 Bd5 22. Re3 Kd7 23. Rc1 Ra8 24. Qb5+ Bc6 25. Qb4 Rhe8 26. d5 Bxd5 27. Rec3 Bc6 28. Qd4+ Kc8 29. Re3 Ra4 30. Qd2 Rg4 31. g3 Rd8 32. Qe2 Rgd4",
    notes: "A classical romantic style victory! Sharvesh gambited the b-pawn in the Evans Gambit to secure rapid development and space. By pinning Black's king in the center and seizing control of the d-file, Sharvesh maintained heavy pressure and successfully converted the initiative after opening up the d-column with a brilliant d5! pawn thrust.",
    summaryText: "Sharvesh played as White and got a Win against opponent TacticalTornado (rating 2090). Opening: Italian Game, Evans Gambit. Result: 1-0. Moves: 1. e4 e5 2. Nf3 Nc6 3. Bc4 Bc5 4. b4 Bxb4 5. c3 Ba5 6. d4 d6 7. Qb3 Qd7 8. dxe5 Bb6 9. Nbd2 Na5 10. Qc2 Nxc4 11. Nxc4 d5 12. Nxb6 axb6 13. O-O dxe4 14. Qxe4 Qf5 15. Qb4 Ne7 16. Ba3 Nc6 17. Qb2 Be6 18. Rad1 Bc4 19. Rfe1 Rd8 20. Nd4 Nxd4 21. cxd4 Bd5 22. Re3 Kd7 23. Rc1 Ra8 24. Qb5+ Bc6 25. Qb4 Rhe8 26. d5 Bxd5 27. Rec3 Bc6 28. Qd4+ Kc8 29. Re3 Ra4 30. Qd2 Rg4 31. g3 Rd8 32. Qe2 Rgd4. Romantic Evans Gambit play with strong development and tactical bishop pairings."
  },
  {
    id: "game_03",
    date: "2026-04-22",
    event: "Lichess Weekly Arena",
    white: "SuperSonic_2350",
    black: "karatebaby",
    sharveshColor: "Black",
    sharveshResult: "Draw",
    opponent: "SuperSonic_2350",
    opponentRating: 2350,
    sharveshRating: 2170,
    opening: "Slav Defense, Geller Gambit",
    result: "1/2-1/2",
    moves: "1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Nbd7 6. Qc2 Bd6 7. Bd3 O-O 8. O-O dxc4 9. Bxc4 b5 10. Be2 Bb7 11. e4 e5 12. Rd1 Qc7 13. g3 Rfe8 14. dxe5 Nxe5 15. Nd4 Bc5 16. Bf4 Qb6 17. Be3 Neg4 18. Bxg4 Nxg4 19. Nf5 Nxe3 20. Nxe3 Bxe3 21. fxe3 Qxe3+ 22. Qf2 Qxf2+ 23. Kxf2 Rad8 24. b4 Kf8 25. Ke3 Ke7 26. a4 Rxd1 27. Rxd1 a6 28. a5 Bc8 29. Ne2 Bd7 30. Nd4 Rc8 31. Nb3",
    notes: "An incredibly solid draw against a massive 2350-rated opponent. Facing the heavy pressure in the Slav Defense, Sharvesh neutralized White's space advantage with precise piece exchanges (19... Nxe3!). In the resulting endgame, Sharvesh's active king and rook activity easily shut down any hopes of a White breakthrough, earning a well-deserved draw.",
    summaryText: "Sharvesh played as Black and got a Draw against opponent SuperSonic_2350 (rating 2350). Opening: Slav Defense, Geller Gambit. Result: 1/2-1/2. Moves: 1. d4 d5 2. c4 c6 3. Nf3 Nf6 4. Nc3 e6 5. e3 Nbd7 6. Qc2 Bd6 7. Bd3 O-O 8. O-O dxc4 9. Bxc4 b5 10. Be2 Bb7 11. e4 e5 12. Rd1 Qc7 13. g3 Rfe8 14. dxe5 Nxe5 15. Nd4 Bc5 16. Bf4 Qb6 17. Be3 Neg4 18. Bxg4 Nxg4 19. Nf5 Nxe3 20. Nxe3 Bxe3 21. fxe3 Qxe3+ 22. Qf2 Qxf2+ 23. Kxf2 Rad8 24. b4 Kf8 25. Ke3 Ke7 26. a4 Rxd1 27. Rxd1 a6 28. a5 Bc8 29. Ne2 Bd7 30. Nd4 Rc8 31. Nb3. Hard-fought endgame draw against a 2350 rated opponent."
  },
  {
    id: "game_04",
    date: "2026-05-01",
    event: "Spring Rapid Challenge",
    white: "karatebaby",
    black: "SnoozeButton",
    sharveshColor: "White",
    sharveshResult: "Win",
    opponent: "SnoozeButton",
    opponentRating: 2010,
    sharveshRating: 2180,
    opening: "Scandinavian Defense, Main Line",
    result: "1-0",
    moves: "1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 Bf5 6. Bc4 e6 7. Bd2 c6 8. Nd5 Qd8 9. Nxf6+ gxf6 10. c3 Nd7 11. Qe2 Qc7 12. Nh4 Bg6 13. g3 O-O-O 14. O-O-O Bd6 15. Nxg6 hxg6 16. h4 Kb8 17. Kb1 Nb6 18. Bb3 c5 19. dxc5 Bxc5 20. Qf3 f5 21. Bg5 Be7 22. Bf4 Bd6 23. Rxd6 Rxd6 24. Rd1 Rhd8 25. Rxd6 Rxd6 26. h5 gxh5",
    notes: "A textbook execution of positional squeeze in the Scandinavian. Sharvesh capitalized on Black's early queen excursions to secure a massive development lead. By positioning the knight on h4, he forced Black's active light-squared bishop to resign itself to g6, and later liquidated into a winning rook endgame using a beautiful double-pin on the d-file (23. Rxd6!).",
    summaryText: "Sharvesh played as White and got a Win against opponent SnoozeButton (rating 2010). Opening: Scandinavian Defense, Main Line. Result: 1-0. Moves: 1. e4 d5 2. exd5 Qxd5 3. Nc3 Qa5 4. d4 Nf6 5. Nf3 Bf5 6. Bc4 e6 7. Bd2 c6 8. Nd5 Qd8 9. Nxf6+ gxf6 10. c3 Nd7 11. Qe2 Qc7 12. Nh4 Bg6 13. g3 O-O-O 14. O-O-O Bd6 15. Nxg6 hxg6 16. h4 Kb8 17. Kb1 Nb6 18. Bb3 c5 19. dxc5 Bxc5 20. Qf3 f5 21. Bg5 Be7 22. Bf4 Bd6 23. Rxd6 Rxd6 24. Rd1 Rhd8 25. Rxd6 Rxd6 26. h5 gxh5. Strong positional play, pinning Black's pieces to win materials."
  },
  {
    id: "game_05",
    date: "2026-05-18",
    event: "Lichess Masters Arena",
    white: "Grandmaster_Yuri",
    black: "karatebaby",
    sharveshColor: "Black",
    sharveshResult: "Draw",
    opponent: "Grandmaster_Yuri",
    opponentRating: 2280,
    sharveshRating: 2190,
    opening: "Ruy Lopez, Closed Chigorin",
    result: "1/2-1/2",
    moves: "1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Na5 10. Bc2 c5 11. d4 Qc7 12. Nbd2 cxd4 13. cxd4 Nc6 14. Nb3 a5 15. Be3 a4 16. Nbd2 Bd7 17. Rc1 Qb7 18. Bb1 Rfc8 19. Qe2 Bd8 20. Bd3 Rab8 21. a3 h6 22. Bb1 Bb6 23. Qd3 Qa7 24. d5 Ne7 25. Bxb6 Qxb6 26. Nf1 b4 27. Ne3 bxa3 28. bxa3 Qb3 29. Rxc8+ Nxc8 30. Nc4 Qxd3 31. Bxd3 Bb5 32. Rb1 Rb7 33. Ncxe5",
    notes: "A deeply positional draw in the Closed Ruy Lopez. Sharvesh demonstrated profound understanding of Chigorin structures. He counteracted White's kingside build-up with timely counterplay on the queenside (14... a5! and 15... a4!). The game ended in a balanced endgame where Sharvesh's rook and knight coordination denied White any entry squares.",
    summaryText: "Sharvesh played as Black and got a Draw against opponent Grandmaster_Yuri (rating 2280). Opening: Ruy Lopez, Closed Chigorin. Result: 1/2-1/2. Moves: 1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Ba4 Nf6 5. O-O Be7 6. Re1 b5 7. Bb3 d6 8. c3 O-O 9. h3 Na5 10. Bc2 c5 11. d4 Qc7 12. Nbd2 cxd4 13. cxd4 Nc6 14. Nb3 a5 15. Be3 a4 16. Nbd2 Bd7 17. Rc1 Qb7 18. Bb1 Rfc8 19. Qe2 Bd8 20. Bd3 Rab8 21. a3 h6 22. Bb1 Bb6 23. Qd3 Qa7 24. d5 Ne7 25. Bxb6 Qxb6 26. Nf1 b4 27. Ne3 bxa3 28. bxa3 Qb3 29. Rxc8+ Nxc8 30. Nc4 Qxd3 31. Bxd3 Bb5 32. Rb1 Rb7 33. Ncxe5. Classical positional drawing line in Ruy Lopez."
  },
  {
    id: "game_06",
    date: "2026-06-02",
    event: "Lichess Super Blitz",
    white: "karatebaby",
    black: "SpeedyGonzales",
    sharveshColor: "White",
    sharveshResult: "Win",
    opponent: "SpeedyGonzales",
    opponentRating: 2110,
    sharveshRating: 2195,
    opening: "Queen's Gambit Declined, Classical",
    result: "1-0",
    moves: "1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 c6 8. Qc2 Nbd7 9. Nge2 Re8 10. O-O Nf8 11. f3 g6 12. Rad1 Ne6 13. Bh4 b6 14. Kh1 Bb7 15. e4 Rc8 16. e5 Nd7 17. Bxe7 Qxe7 18. f4 f5 19. g4 fxg4 20. f5 gxf5 21. Bxf5 Ndf8 22. Bxg4 Rc7 23. Ng3 Qg5 24. Nh5 Kh8 25. Nf6 Rd8 26. Rg1 Qh4 27. Bxe6 Nxe6 28. Rg4 Qh6 29. Rdg1 Rcc8 30. Qf5",
    notes: "Attacking chess at its finest! Sharvesh played a masterful Carlsbad structure game in the Queen's Gambit. Realizing Black's king was vulnerable, Sharvesh launched a kingside pawn storm with f4-f5. Black's defenses crumbled after the beautiful tactical bishop retreat (22. Bxg4!) followed by the knight landing on the f6 outpost (25. Nf6!).",
    summaryText: "Sharvesh played as White and got a Win against opponent SpeedyGonzales (rating 2110). Opening: Queen's Gambit Declined, Classical. Result: 1-0. Moves: 1. d4 d5 2. c4 e6 3. Nc3 Nf6 4. cxd5 exd5 5. Bg5 Be7 6. e3 O-O 7. Bd3 c6 8. Qc2 Nbd7 9. Nge2 Re8 10. O-O Nf8 11. f3 g6 12. Rad1 Ne6 13. Bh4 b6 14. Kh1 Bb7 15. e4 Rc8 16. e5 Nd7 17. Bxe7 Qxe7 18. f4 f5 19. g4 fxg4 20. f5 gxf5 21. Bxf5 Ndf8 22. Bxg4 Rc7 23. Ng3 Qg5 24. Nh5 Kh8 25. Nf6 Rd8 26. Rg1 Qh4 27. Bxe6 Nxe6 28. Rg4 Qh6 29. Rdg1 Rcc8 30. Qf5. Spectacular kingside attack in the Carlsbad structure QGD."
  },
  {
    id: "game_07",
    date: "2026-06-14",
    event: "Summer Blitz Marathon",
    white: "karatebaby",
    black: "UltraBulletKing",
    sharveshColor: "White",
    sharveshResult: "Loss",
    opponent: "UltraBulletKing",
    opponentRating: 2210,
    sharveshRating: 2185,
    opening: "Caro-Kann, Fantasy Variation",
    result: "0-1",
    moves: "1. e4 c6 2. d4 d5 3. f3 e6 4. Nc3 Bb4 5. Be3 Ne7 6. a3 Ba5 7. Bd3 b6 8. Nge2 Ba6 9. O-O Bxd3 10. Qxd3 Bxc3 11. Nxc3 O-O 12. Ne2 Nd7 13. c3 c5 14. e5 Nc6 15. f4 f5 16. exf6 Qxf6 17. Rae1 Rae8 18. Ng3 cxd4 19. cxd4 Na5 20. f5 e5 21. dxe5 Nxe5 22. Qxd5+ Qf7 23. Qxf7+ Kxf7 24. Bd4 Nd3 25. Rxe8 Rxe8 26. Nh5",
    notes: "A tough tactical loss in the aggressive Fantasy Caro-Kann. Sharvesh achieved a good position out of the opening but became overly ambitious with the kingside knight maneuvers. Black countered brilliantly in the center, winning key files and leaving Sharvesh's king isolated and prone to mating threats in the late endgame.",
    summaryText: "Sharvesh played as White and got a Loss against opponent UltraBulletKing (rating 2210). Opening: Caro-Kann, Fantasy Variation. Result: 0-1. Moves: 1. e4 c6 2. d4 d5 3. f3 e6 4. Nc3 Bb4 5. Be3 Ne7 6. a3 Ba5 7. Bd3 b6 8. Nge2 Ba6 9. O-O Bxd3 10. Qxd3 Bxc3 11. Nxc3 O-O 12. Ne2 Nd7 13. c3 c5 14. e5 Nc6 15. f4 f5 16. exf6 Qxf6 17. Rae1 Rae8 18. Ng3 cxd4 19. cxd4 Na5 20. f5 e5 21. dxe5 Nxe5 22. Qxd5+ Qf7 23. Qxf7+ Kxf7 24. Bd4 Nd3 25. Rxe8 Rxe8 26. Nh5. Fantasy Caro-Kann center collapse, leading to a late endgame defeat."
  },
  {
    id: "game_08",
    date: "2026-06-28",
    event: "Lichess Monthly Chessboard",
    white: "ViciousViking_2290",
    black: "karatebaby",
    sharveshColor: "Black",
    sharveshResult: "Win",
    opponent: "ViciousViking_2290",
    opponentRating: 2290,
    sharveshRating: 2190,
    opening: "Caro-Kann Defense, Advance Variation",
    result: "0-1",
    moves: "1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 5. Be2 c5 6. Be3 Qb6 7. Nc3 Qxb2 8. Qb1 Qxb1+ 9. Rxb1 c4 10. Rxb7 Nc6 11. Kd2 Bb4 12. Rb1 Ba5 13. Ng5 Nge7 14. g4 Bg6 15. h4 h6 16. h5 Bxc2 17. Kxc2 hxg5 18. Nb5 O-O 19. Bxg5 f6 20. exf6 gxf6 21. Be3 Rab8 22. Nd6 Bb6 23. Rxb8 Rxb8 24. Kc3 Bxd4+ 25. Bxd4 Rxb1 26. Bxf6 Re1 27. Kd2 Rh1 28. g5 Nf5 29. Nxf5 exf5 30. Bf3 Rh2 31. Bxd5+ Kf8 32. Bxc6 Rxf2+ 33. Ke3",
    notes: "A deeply instructive Caro-Kann match where Sharvesh out-prepared a 2290 player! Sharvesh played the aggressive, concrete Qb6 variation. After standard bishop development, Sharvesh pocketed White's b2 pawn, defended tenaciously under White's rook pressure on b7, and then uncorked a stunning exchange combination starting with (24... Bxd4+!) to emerge with a completely winning rook endgame.",
    summaryText: "Sharvesh played as Black and got a Win against opponent ViciousViking_2290 (rating 2290). Opening: Caro-Kann Defense, Advance Variation. Result: 0-1. Moves: 1. e4 c6 2. d4 d5 3. e5 Bf5 4. Nf3 e6 5. Be2 c5 6. Be3 Qb6 7. Nc3 Qxb2 8. Qb1 Qxb1+ 9. Rxb1 c4 10. Rxb7 Nc6 11. Kd2 Bb4 12. Rb1 Ba5 13. Ng5 Nge7 14. g4 Bg6 15. h4 h6 16. h5 Bxc2 17. Kxc2 hxg5 18. Nb5 O-O 19. Bxg5 f6 20. exf6 gxf6 21. Be3 Rab8 22. Nd6 Bb6 23. Rxb8 Rxb8 24. Kc3 Bxd4+ 25. Bxd4 Rxb1 26. Bxf6 Re1 27. Kd2 Rh1 28. g5 Nf5 29. Nxf5 exf5 30. Bf3 Rh2 31. Bxd5+ Kf8 32. Bxc6 Rxf2+ 33. Ke3. Premium Caro-Kann masterclass with dynamic double-bishop coordination."
  },
  {
    id: "game_09",
    date: "2026-07-02",
    event: "Lichess Weekly Grand",
    white: "StockfishFanboy",
    black: "karatebaby",
    sharveshColor: "Black",
    sharveshResult: "Loss",
    opponent: "StockfishFanboy",
    opponentRating: 2240,
    sharveshRating: 2180,
    opening: "French Defense, Winawer",
    result: "1-0",
    moves: "1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5 5. a3 Bxc3+ 6. bxc3 Ne7 7. Qg4 Qc7 8. Qxg7 Rg8 9. Qxh7 cxd4 10. Ne2 Nbc6 11. f4 Bd7 12. Qd3 dxc3 13. Qxc3 Nf5 14. Rb1 O-O-O 15. Rg1 d4 16. Qd3 Na5 17. g4 Nh4 18. Nxd4 Ba4 19. c3 Nb3 20. Rxb3 Bxb3 21. Qg3 Rxd4 22. cxd4 Qxc1+ 23. Kf2 Qd2+ 24. Be2 Qxd4+ 25. Qe3 Qxe3+ 26. Kxe3 Bd5 27. Bd3 Kd7 28. Rg3 Ng2+ 29. Kd4 Nxf4 30. h4",
    notes: "A hyper-theoretical Winawer French Defense where Sharvesh fell prey to a deeply researched line. He went for the sharp, double-edged Qg4-Qc7 line, capturing the center pawns. However, White's g-pawn and h-pawn runners (30. h4!) proved too fast, squeezing Sharvesh's minor pieces out of play. A great lesson on dynamic flank pawn speeds.",
    summaryText: "Sharvesh played as Black and got a Loss against opponent StockfishFanboy (rating 2240). Opening: French Defense, Winawer. Result: 1-0. Moves: 1. e4 e6 2. d4 d5 3. Nc3 Bb4 4. e5 c5 5. a3 Bxc3+ 6. bxc3 Ne7 7. Qg4 Qc7 8. Qxg7 Rg8 9. Qxh7 cxd4 10. Ne2 Nbc6 11. f4 Bd7 12. Qd3 dxc3 13. Qxc3 Nf5 14. Rb1 O-O-O 15. Rg1 d4 16. Qd3 Na5 17. g4 Nh4 18. Nxd4 Ba4 19. c3 Nb3 20. Rxb3 Bxb3 21. Qg3 Rxd4 22. cxd4 Qxc1+ 23. Kf2 Qd2+ 24. Be2 Qxd4+ 25. Qe3 Qxe3+ 26. Kxe3 Bd5 27. Bd3 Kd7 28. Rg3 Ng2+ 29. Kd4 Nxf4 30. h4. Winawer French flank pawn storm loss."
  },
  {
    id: "game_10",
    date: "2026-07-11",
    event: "FIDE Online Arena",
    white: "Grandmaster_Yuri",
    black: "karatebaby",
    sharveshColor: "Black",
    sharveshResult: "Win",
    opponent: "Grandmaster_Yuri",
    opponentRating: 2280,
    sharveshRating: 2195,
    opening: "Nimzo-Indian Defense, Hübner Variation",
    result: "0-1",
    moves: "1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Bd3 d5 6. Nf3 c5 7. O-O Nc6 8. a3 Bxc3 9. bxc3 dxc4 10. Bxc4 Qc7 11. Bd3 e5 12. Qc2 Re8 13. Nxe5 Nxe5 14. dxe5 Qxe5 15. f3 Bd7 16. a4 Rad8 17. e4 Bc6 18. Be3 b6 19. Rfe1 Nh5 20. Bf1 Nf4 21. a5 b5 22. a6 h5 23. Rad1 h4 24. Rxd8 Rxd8 25. Rd1 Rxd1 26. Qxd1 Ne6 27. Qd2 g5 28. h3 Kg7",
    notes: "A strategic gem by Sharvesh! Facing his favorite nemesis Yuri, Sharvesh utilized the Hubner Nimzo-Indian to create a bulletproof dark-square blockade. Slowly grinding down White's isolated pawns, Sharvesh consolidated his kingside safety, created a passed h-pawn (23... h4!), and choked White's active play, showing top-tier positional mastery.",
    summaryText: "Sharvesh played as Black and got a Win against opponent Grandmaster_Yuri (rating 2280). Opening: Nimzo-Indian Defense, Hübner Variation. Result: 0-1. Moves: 1. d4 Nf6 2. c4 e6 3. Nc3 Bb4 4. e3 O-O 5. Bd3 d5 6. Nf3 c5 7. O-O Nc6 8. a3 Bxc3 9. bxc3 dxc4 10. Bxc4 Qc7 11. Bd3 e5 12. Qc2 Re8 13. Nxe5 Nxe5 14. dxe5 Qxe5 15. f3 Bd7 16. a4 Rad8 17. e4 Bc6 18. Be3 b6 19. Rfe1 Nh5 20. Bf1 Nf4 21. a5 b5 22. a6 h5 23. Rad1 h4 24. Rxd8 Rxd8 25. Rd1 Rxd1 26. Qxd1 Ne6 27. Qd2 g5 28. h3 Kg7. Hübner Nimzo-Indian blockade win against Yuri."
  }
];

export function getCosineSimilarity(vecA: number[], vecB: number[]): number {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

// Simple fallback keyword match when embedding is unavailable or key is missing
export function searchKeywordGames(query: string): (ChessGame & { similarity: number })[] {
  const words = query.toLowerCase().replace(/[^a-z0-9 ]/g, "").split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return games.map(g => ({ ...g, similarity: 0 }));
  }

  return games.map(game => {
    let score = 0;
    const textToSearch = `${game.opening} ${game.notes} ${game.white} ${game.black} ${game.sharveshColor} ${game.sharveshResult} ${game.moves}`.toLowerCase();
    
    words.forEach(word => {
      // Direct matches
      if (textToSearch.includes(word)) {
        score += 1;
      }
      
      // Exact matches for result and color
      if (word === "win" && game.sharveshResult.toLowerCase() === "win") score += 2;
      if (word === "loss" && game.sharveshResult.toLowerCase() === "loss") score += 2;
      if (word === "draw" && game.sharveshResult.toLowerCase() === "draw") score += 2;
      if (word === "black" && game.sharveshColor.toLowerCase() === "black") score += 2;
      if (word === "white" && game.sharveshColor.toLowerCase() === "white") score += 2;
      
      // Opening match booster
      if (game.opening.toLowerCase().includes(word)) score += 3;
    });

    const maxScore = words.length * 3;
    const similarity = maxScore > 0 ? Math.min(score / maxScore, 1) : 0;

    return {
      ...game,
      similarity
    };
  }).sort((a, b) => b.similarity - a.similarity);
}
