// opening-courses.js
//
// Eröffnungskurse. moves enthält die Züge, in geschweiften Klammern steht die Erklärung zum Zug davor.

const COURSES_A = [
  {
    id: "pirc",
    name: "Pirc-Verteidigung",
    side: "b",
    families: ["Pirc Defense", "Modern Defense"],
    intro:
      "Deine meistgespielte Eröffnung mit Schwarz. Du lässt Weiß das Zentrum bauen, stellst den Läufer auf g7 und greifst das Zentrum danach mit …e5 oder …c5 an.",
    lines: [
      {
        id: "klassisch",
        name: "Klassisches System (Sf3 und Le2)",
        intro: "Weiß entwickelt sich ruhig. Du rochierst und stößt dann mit …e5 ins Zentrum.",
        moves: `
          e4 d6 {Hält e5 unter Kontrolle und bereitet …Sf6 vor.}
          d4 Nf6 {Greift e4 an. Weiß muss den Bauern erst decken.}
          Nc3 g6 {Macht Platz für den Läufer auf g7.}
          Nf3 Bg7 {Der Läufer zielt über die lange Diagonale auf d4.}
          Be2 O-O {Erst den König sichern, dann im Zentrum zuschlagen.}
          O-O c6 {Nimmt Weiß die Felder b5 und d5 und bereitet …Sbd7 und …e5 vor.}
          a4 Nbd7 {Der Springer unterstützt den Vorstoß …e5.}
          Be3 e5 {Der typische Gegenstoß. Jetzt hast du auch einen Fuß im Zentrum.}`,
      },
      {
        id: "oesterreich",
        name: "Österreichischer Angriff (f4)",
        intro: "Weiß baut mit f4 ein breites Zentrum. Du greifst es von der Seite mit …c5 an.",
        moves: `
          e4 d6 d4 Nf6 Nc3 g6 f4 Bg7 {Ruhig weiterentwickeln. Das große Zentrum wird später zum Ziel.}
          Nf3 O-O {König in Sicherheit, bevor Weiß mit e5 loslegt.}
          Bd3 Na6 {Der Springer will nach c7 oder b4 und unterstützt …c5.}
          O-O c5 {Angriff auf d4. Das Zentrum von Weiß gerät unter Druck.}
          d5 Bg4 {Fesselt den Springer, der e5 stützt. Danach kommt …Sc7 und …e6.}`,
      },
      {
        id: "150er",
        name: "150er-Angriff (Le3 und Dd2)",
        intro:
          "Weiß will mit Lh6 deinen Läufer tauschen und am Königsflügel angreifen. Du wartest mit …Lg7 und spielst zuerst am Damenflügel.",
        moves: `
          e4 d6 d4 Nf6 Nc3 g6 Be3 c6 {Du lässt den Läufer noch auf f8. So läuft Lh6 ins Leere.}
          Qd2 b5 {Raum am Damenflügel und die Drohung …b4 gegen den Springer.}
          Bd3 Nbd7 {Entwickelt sich und stützt …e5.}
          Nf3 e5 {Gegenstoß im Zentrum, bevor Weiß angreift.}`,
      },
      {
        id: "gabeltrick",
        name: "Gabeltrick gegen Lc4",
        intro: "Stellt Weiß den Läufer früh nach c4, gewinnst du mit einem kleinen Trick das Zentrum zurück.",
        moves: `
          e4 d6 d4 Nf6 Nc3 g6 Bc4 Bg7 {Normal weiterentwickeln.}
          Nf3 O-O {Rochieren. Der Trick klappt erst, wenn dein König sicher steht.}
          O-O Nxe4 {Der Trick: Du gibst den Springer kurz her.}
          Nxe4 d5 {Bauerngabel! Läufer und Springer sind gleichzeitig angegriffen, du holst die Figur zurück.}
          Bd3 dxe4 {Figur zurück, und das weiße Zentrum ist aufgelöst.}
          Bxe4 c5 {Sofort das restliche Zentrum angreifen.}`,
      },
      {
        id: "fruehedame",
        name: "Gegen die frühe Dame (Lc4 und Df3)",
        intro:
          "Viele Gegner auf deiner Stufe versuchen das Schäfermatt. Du deckst f7 nebenbei und jagst die Figuren.",
        moves: `
          e4 d6 Bc4 Nf6 {Der Springer deckt bereits h5 und stellt sich Df3 in den Weg.}
          Qf3 Nc6 {Entwickelt sich und droht …Se5 mit Gabel auf Dame und Läufer.}
          Nc3 Ne5 {Gabel! Dame und Läufer sind angegriffen.}
          Qe2 Nxc4 {Du nimmst das Läuferpaar. Der gefährliche Läufer ist weg.}
          Qxc4 e5 {Jetzt in Ruhe das Zentrum besetzen.}`,
      },
    ],
  },
  {
    id: "italienisch",
    name: "Italienische Partie",
    side: "w",
    families: ["Italian Game", "Giuoco Piano Game"],
    intro:
      "Ein Klassiker mit schneller Entwicklung. Der Läufer auf c4 zielt auf f7, und mit c3 und d4 baust du ein starkes Zentrum.",
    lines: [
      {
        id: "c3d4",
        name: "Hauptlinie mit c3 und d4",
        intro: "Du baust mit c3 und d4 das Zentrum auf und entwickelst dich mit Tempo.",
        moves: `
          e4 {Besetzt das Zentrum und öffnet Läufer und Dame.}
          e5 Nf3 {Greift e5 an und entwickelt sich.}
          Nc6 Bc4 {Der Läufer zielt auf f7, den schwächsten Punkt von Schwarz.}
          Bc5 c3 {Bereitet d4 vor.}
          Nf6 d4 {Zentrum mit Tempo: Der Läufer auf c5 ist angegriffen.}
          exd4 cxd4 {Zwei Bauern im Zentrum, und wieder muss der Läufer ziehen.}
          Bb4+ Bd2 {Das Schach einfach mit Entwicklung abwehren.}
          Bxd2+ Nbxd2 {Mit dem Springer zurückschlagen, er deckt dabei e4.}
          d5 exd5 {Nimm den Bauern. Danach hast du freies Spiel für deine Figuren.}
          Nxd5 O-O {König sicher, als Nächstes kommt der Turm nach e1.}`,
      },
      {
        id: "fegatello",
        name: "Zweispringerspiel: Fegatello-Angriff",
        intro:
          "Spielt Schwarz 3…Sf6, greifst du mit Sg5 sofort f7 an. Nimmt Schwarz auf d5 mit dem Springer zurück, opferst du auf f7.",
        moves: `
          e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 {Springer und Läufer greifen zusammen f7 an.}
          d5 exd5 {Bauer nehmen. Der Läufer schaut weiter auf f7.}
          Nxd5 Nxf7 {Das Opfer! Der König muss ins Freie.}
          Kxf7 Qf3+ {Schach und zugleich Angriff auf den Springer d5.}
          Ke6 Nc3 {Noch ein Angreifer auf den gefesselten Springer d5.}
          Ncb4 O-O {König in Sicherheit, der Turm kommt gleich ins Spiel.}
          c6 d4 {Öffnet das Zentrum gegen den König auf e6.}`,
      },
      {
        id: "sa5",
        name: "Zweispringerspiel: Schwarz spielt 5…Sa5",
        intro:
          "Die bessere Verteidigung von Schwarz. Du bleibst einen Bauern vorn und ziehst dich geordnet zurück.",
        moves: `
          e4 e5 Nf3 Nc6 Bc4 Nf6 Ng5 d5 exd5 Na5 Bb5+ {Der Läufer weicht mit Schach aus.}
          c6 dxc6 {Bauer nehmen, du bleibst Material vorn.}
          bxc6 Be2 {Zurück auf ein sicheres Feld. Der Läufer deckt auch g4.}
          h6 Nf3 {Der Springer geht zurück, alles ist gedeckt.}
          e4 Ne5 {Das beste Feld. Von hier stört der Springer Schwarz.}`,
      },
      {
        id: "pianissimo",
        name: "Ruhige Variante mit d3",
        intro: "Ohne frühes d4. Du entwickelst alles, rochierst und bereitest d4 in Ruhe vor.",
        moves: `
          e4 e5 Nf3 Nc6 Bc4 Bc5 c3 Nf6 d3 {Deckt e4 sicher. Der Plan d4 kommt später.}
          d6 O-O {König in Sicherheit.}
          O-O Re1 {Der Turm stützt e4 und macht f1 für den Springer frei.}
          a6 Bb3 {Der Läufer weicht …b5 und …Sa5 schon vorher aus.}
          Ba7 h3 {Nimmt dem Läufer das Feld g4 und verhindert die Fesselung.}`,
      },
      {
        id: "sd4falle",
        name: "Die Falle 3…Sd4",
        intro:
          "Schwarz hofft, dass du auf e5 nimmst. Dann käme …Dg5 mit Doppelangriff. Tausche stattdessen einfach den Springer.",
        moves: `
          e4 e5 Nf3 Nc6 Bc4 Nd4 Nxd4 {Nicht auf e5 nehmen! Einfach den Springer tauschen.}
          exd4 O-O {Schnell rochieren. Du bist in der Entwicklung weit voraus.}
          Nf6 Re1 {Stützt e4 und stellt den Turm auf die e-Linie.}
          d6 c3 {Greift den vorgerückten Bauern an und öffnet das Zentrum.}`,
      },
    ],
  },
  {
    id: "carokann",
    name: "Caro-Kann",
    side: "b",
    families: ["Caro Kann Defense"],
    intro:
      "Solide Verteidigung gegen e4. Du stützt …d5 mit …c6 und bringst den Läufer nach draußen, bevor du …e6 spielst.",
    lines: [
      {
        id: "vorstoss",
        name: "Vorstoßvariante (3.e5)",
        intro: "Weiß schließt das Zentrum. Du entwickelst den Läufer nach f5 und greifst dann d4 mit …c5 an.",
        moves: `
          e4 c6 {Bereitet …d5 vor. Der Bauer kann auf d5 zurückschlagen.}
          d4 d5 {Greift e4 an.}
          e5 Bf5 {Der Läufer kommt raus, bevor …e6 ihn einsperrt.}
          Nf3 e6 {Stützt d5 und öffnet den Läufer f8.}
          Be2 c5 {Angriff auf die Bauernkette an ihrer Basis d4.}
          O-O Nc6 {Noch mehr Druck auf d4.}
          c3 cxd4 {Öffnet die c-Linie.}
          cxd4 Nge7 {Der Springer will nach f5 oder c6 und greift weiter d4 an.}`,
      },
      {
        id: "abtausch",
        name: "Abtauschvariante (3.exd5)",
        intro: "Symmetrische Struktur. Du entwickelst dich natürlich und bringst den Läufer nach g4.",
        moves: `
          e4 c6 d4 d5 exd5 cxd5 {Mit dem c-Bauern zurückschlagen. Du behältst einen Bauern im Zentrum.}
          Bd3 Nc6 {Greift d4 an.}
          c3 Nf6 {Normale Entwicklung.}
          Bf4 Bg4 {Der Läufer kommt raus und stört die weiße Dame.}
          Qb3 Qd7 {Deckt b7 und hält den Läufer g4 gedeckt.}
          Nd2 e6 {Jetzt erst …e6, der Läufer ist ja schon draußen.}
          Ngf3 Bxf3 {Tauscht den Springer, bevor er nach e5 springt.}
          Nxf3 Bd6 {Bietet den Tausch der Läufer an und macht die Rochade frei.}`,
      },
      {
        id: "klassisch",
        name: "Klassische Variante (3.Sc3)",
        intro: "Du tauschst auf e4 und entwickelst den Läufer mit Tempo.",
        moves: `
          e4 c6 d4 d5 Nc3 dxe4 {Löst die Spannung im Zentrum auf.}
          Nxe4 Bf5 {Entwicklung mit Angriff auf den Springer.}
          Ng3 Bg6 {Der Läufer bleibt auf der guten Diagonale.}
          h4 h6 {Macht dem Läufer das Feld h7 frei. Sonst fängt h5 ihn.}
          Nf3 Nd7 {Nimmt dem Springer das Feld e5.}
          h5 Bh7 {Zurück auf das vorbereitete Feld.}
          Bd3 Bxd3 {Tauscht den starken weißen Läufer.}
          Qxd3 e6 {Solide Stellung ohne Schwächen.}`,
      },
      {
        id: "zweispringer",
        name: "Zweispringer-Variante (Sc3 und Sf3)",
        intro: "Weiß entwickelt beide Springer. Du fesselst mit …Lg4 und tauschst.",
        moves: `
          e4 c6 Nc3 d5 {Trotzdem …d5. Der Bauer c6 stützt ihn.}
          Nf3 Bg4 {Fesselt den Springer und entwickelt den Läufer vor …e6.}
          h3 Bxf3 {Tauschen statt zurückweichen. Das spart Zeit.}
          Qxf3 e6 {Stützt d5. Dein schlechter Läufer ist schon getauscht.}
          d4 Nf6 {Entwickelt sich und greift e4 an.}
          Bd3 dxe4 {Löst das Zentrum auf.}
          Nxe4 Nxe4 {Vereinfacht die Stellung.}
          Qxe4 Nd7 {Der Springer geht nach f6 und vertreibt die Dame mit Tempo.}`,
      },
    ],
  },
  {
    id: "skandinavisch",
    name: "Skandinavische Verteidigung",
    side: "b",
    families: ["Scandinavian Defense"],
    intro: "Du greifst e4 sofort an. Deine Dame kommt früh ins Spiel und stellt sich auf a5 sicher hin.",
    lines: [
      {
        id: "haupt",
        name: "Hauptlinie mit …Da5",
        intro: "Dame nach a5, dann …Sf6, …c6 und …Lf5. Der Bauer c6 gibt der Dame einen Rückweg.",
        moves: `
          e4 d5 {Greift e4 sofort an.}
          exd5 Qxd5 {Die Dame schlägt zurück.}
          Nc3 Qa5 {Weg vom Angriff. Auf a5 steht die Dame sicher und aktiv.}
          d4 Nf6 {Entwicklung zuerst.}
          Nf3 c6 {Wichtig: Der Rückweg für die Dame nach c7 oder d8.}
          Bc4 Bf5 {Der Läufer kommt raus, bevor …e6 folgt.}
          Bd2 e6 {Solide. Der Läufer f8 wird frei.}
          Qe2 Bb4 {Fesselt den Springer und nimmt Weiß die Drohung Sd5.}
          O-O-O Nbd7 {Alles entwickelt. Als Nächstes rochierst du.}`,
      },
      {
        id: "sd5",
        name: "Der Trick Sd5",
        intro: "Mit Ld2 droht Weiß einen Abzug gegen deine Dame. Kenne die richtige Antwort.",
        moves: `
          e4 d5 exd5 Qxd5 Nc3 Qa5 d4 Nf6 Nf3 c6 Bc4 Bf5 Bd2 e6 Nd5 Qd8 {Zurück nach d8. Dank …c6 war der Weg frei.}
          Nxf6+ Qxf6 {Mit der Dame schlagen hält die Bauern heil.}`,
      },
      {
        id: "e5",
        name: "Weiß spielt 2.e5",
        intro: "Weiß schiebt vorbei. Du bekommst eine Art Französisch, aber mit dem guten Läufer draußen.",
        moves: `
          e4 d5 e5 Bf5 {Erst den Läufer raus.}
          d4 e6 {Dann die Bauernkette aufbauen.}
          Nf3 c5 {Angriff auf d4.}
          c3 Nc6 {Mehr Druck auf d4.}
          Be2 Qb6 {Die Dame schaut auf b2 und d4.}`,
      },
      {
        id: "d3",
        name: "Weiß spielt 2.d3",
        intro: "Das hattest du zuletzt auf dem Brett. Du tauschst die Damen, Weiß verliert die Rochade.",
        moves: `
          e4 d5 d3 dxe4 {Nimm den Bauern.}
          dxe4 Qxd1+ {Damentausch. Der weiße König muss schlagen und kann nicht mehr rochieren.}
          Kxd1 e5 {Besetzt das Zentrum und öffnet den Läufer.}
          Nf3 Bd6 {Deckt e5.}
          Bc4 Nf6 {Greift e4 an und macht die Rochade bereit.}`,
      },
      {
        id: "sc3",
        name: "Weiß spielt 2.Sc3",
        intro: "Weiß deckt e4 mit dem Springer. Du schiebst vorbei und gewinnst Raum.",
        moves: `
          e4 d5 Nc3 d4 {Mit Tempo vorbei. Der Springer muss weg.}
          Nce2 e5 {Stützt d4 und besetzt das Zentrum.}
          Ng3 Be6 {Entwickelt den Läufer auf eine gute Diagonale.}
          Nf3 f6 {Deckt e5 fest ab.}`,
      },
    ],
  },
  {
    id: "london",
    name: "Londoner System",
    side: "w",
    families: ["Queens Pawn Opening", "London System"],
    intro:
      "Dein Aufbau mit d4 und Lf4. Fast immer dieselben Züge: Lf4, e3, Sf3, c3, Sbd2, Ld3. Leicht zu lernen und sehr solide.",
    lines: [
      {
        id: "grund",
        name: "Grundaufbau",
        intro: "Der Standardaufbau gegen …d5 und …e6. Am Ende springt der Springer nach e5.",
        moves: `
          d4 {Besetzt das Zentrum.}
          d5 Bf4 {Der Läufer kommt raus, bevor e3 ihn einsperrt.}
          Nf6 e3 {Stützt d4 und öffnet den Läufer f1.}
          e6 Nf3 {Kontrolliert e5.}
          c5 c3 {Hält d4 fest, egal was Schwarz tauscht.}
          Nc6 Nbd2 {Der Springer stützt e4 und f3.}
          Bd6 Bg3 {Lass Schwarz tauschen. Dann öffnet sich die h-Linie für deinen Turm.}
          O-O Bd3 {Der Läufer zielt auf h7.}
          b6 Ne5 {Der Vorposten. Danach kommt f4 und ein Angriff am Königsflügel.}`,
      },
      {
        id: "kid",
        name: "Gegen den Aufbau mit …g6",
        intro:
          "Gegen das Fianchetto spielst du Le2 statt Ld3 und h3, damit dein Läufer ein Rückzugsfeld hat.",
        moves: `
          d4 Nf6 Bf4 {Derselbe Aufbau wie immer.}
          g6 e3 {Stützt d4 und öffnet den Läufer f1.}
          Bg7 Nf3 {Entwickeln und e5 kontrollieren.}
          O-O Be2 {Auf d3 würde der Läufer nur auf g6 beißen. e2 ist hier besser.}
          d6 h3 {Sichert dem Läufer f4 das Feld h2 gegen …Sh5.}
          c5 c3 {Hält das Zentrum fest.}
          b6 O-O {König sicher.}
          Bb7 Nbd2 {Alles entwickelt. Jetzt kannst du mit a4 oder Te1 weiterspielen.}`,
      },
      {
        id: "lf5",
        name: "Schwarz kopiert mit …Lf5",
        intro: "Zieht Schwarz den Läufer früh raus, wird b7 schwach. Greif mit c4 und Db3 an.",
        moves: `
          d4 d5 Bf4 Bf5 e3 {Wie gewohnt: d4 stützen.}
          e6 c4 {Angriff auf d5. Der Läufer c8 fehlt Schwarz jetzt am Damenflügel.}
          Nf6 Qb3 {Greift b7 an, das der Läufer nicht mehr deckt.}
          Qc8 Nc3 {Mehr Druck auf d5.}
          c6 Nf3 {Ruhig fertig entwickeln. Du stehst angenehm.}`,
      },
      {
        id: "db6",
        name: "Gegen …c5 und …Db6",
        intro: "Schwarz greift b2 an. Biete den Damentausch an und weiche dann richtig aus.",
        moves: `
          d4 d5 Bf4 Nf6 e3 c5 c3 {Hält d4 fest, bevor Schwarz mit …Db6 Druck macht.}
          Nc6 Nf3 {Entwickelt und deckt d4 noch einmal.}
          Qb6 Qb3 {Deckt b2 und bietet den Damentausch an.}
          c4 Qc2 {Ausweichen. Die Dame bleibt auf der Diagonale nach h7.}
          Bf5 Qc1 {Nicht auf f5 nehmen! Nach …Dxb2 geht dein Turm auf a1 verloren.}
          e6 Nbd2 {Entwickeln und e4 vorbereiten.}`,
      },
    ],
  },
  {
    id: "koenigsindisch",
    name: "Königsindisch",
    side: "b",
    families: ["Indian Game", "Kings Indian Defense"],
    intro:
      "Gegen d4 spielst du denselben Aufbau wie im Pirc: …Sf6, …g6, …Lg7, …d6, Rochade. Danach kommt …e5.",
    lines: [
      {
        id: "haupt",
        name: "Klassische Hauptlinie",
        intro: "Weiß schließt das Zentrum mit d5. Du greifst am Königsflügel mit …f5 an.",
        moves: `
          d4 Nf6 {Verhindert e4 und hält alles flexibel.}
          c4 g6 {Platz für den Läufer.}
          Nc3 Bg7 {Der Läufer auf der langen Diagonale.}
          e4 d6 {Stoppt e5 und bereitet …e5 vor.}
          Nf3 O-O {König in Sicherheit.}
          Be2 e5 {Der Gegenstoß. Der Bauer ist indirekt gedeckt.}
          O-O Nc6 {Druck auf d4. Weiß muss sich entscheiden.}
          d5 Ne7 {Der Springer geht zum Königsflügel.}
          Ne1 Nd7 {Macht dem f-Bauern den Weg frei.}
          Nd3 f5 {Dein Angriff am Königsflügel beginnt.}`,
      },
      {
        id: "abtausch",
        name: "Abtauschvariante",
        intro: "Weiß tauscht auf e5 und die Damen. Das Endspiel ist für dich völlig in Ordnung.",
        moves: `
          d4 Nf6 c4 g6 Nc3 Bg7 e4 d6 Nf3 O-O Be2 e5 dxe5 dxe5 {Zurückschlagen.}
          Qxd8 Rxd8 {Der Turm steht auf der offenen Linie gut.}
          Bg5 Re8 {Geht aus der Fesselung und deckt e5.}
          Nd5 Nxd5 {Den starken Springer sofort tauschen.}
          cxd5 c6 {Greift den Bauern an und öffnet deine Figuren.}`,
      },
      {
        id: "london",
        name: "Gegen das Londoner System",
        intro: "Gegen Lf4 bereitest du …e5 mit …Sbd7 und …De8 vor.",
        moves: `
          d4 Nf6 Bf4 g6 {Dein gewohnter Aufbau funktioniert auch hier.}
          e3 Bg7 {Läufer auf die lange Diagonale.}
          Nf3 O-O {König in Sicherheit.}
          Be2 d6 {Kontrolliert e5.}
          O-O Nbd7 {Stützt …e5.}
          h3 Qe8 {Die Dame hilft bei …e5 und geht aus der d-Linie.}
          c4 e5 {Geschafft. Der Läufer f4 muss weichen.}`,
      },
      {
        id: "colle",
        name: "Weiß spielt ruhig mit e3",
        intro: "Ohne c4 hat Weiß wenig Druck. Du baust dich auf und spielst …e5.",
        moves: `
          d4 Nf6 Nf3 g6 {Dein gewohnter Aufbau.}
          e3 Bg7 {Läufer auf die lange Diagonale.}
          Bd3 O-O {König in Sicherheit.}
          O-O d6 {Kontrolliert e5 und bereitet den Gegenstoß vor.}
          c3 Nbd7 {Bereitet …e5 vor.}
          e4 e5 {Gleichstand im Zentrum, deine Stellung ist gesund.}`,
      },
    ],
  },
  {
    id: "englund",
    name: "Englund-Gambit",
    side: "b",
    families: ["Englund Gambit"],
    intro:
      "Gegen 1.d4 opferst du mit 1…e5 sofort einen Bauern und stellst mit …De7 und …Db4+ viele Fallen. Wer sie nicht kennt, verliert schnell. Kennt Weiß die richtigen Züge, stehst du schlechter. Spiel es deshalb als Überraschung.",
    lines: [
      {
        id: "falle",
        name: "Die Hauptfalle: Matt in 8 Zügen",
        intro:
          "Der bekannteste Trick. Deckt Weiß den Turm mit 6.Lc3, gewinnst du mindestens den Turm und oft sofort die Partie.",
        moves: `
          d4 e5 {Das Gambit! Du bietest sofort einen Bauern an.}
          dxe5 Nc6 {Entwickelt sich und greift e5 an.}
          Nf3 Qe7 {Greift e5 noch einmal an und bereitet das Schach auf b4 vor.}
          Bf4 Qb4+ {Schach, und zugleich sind der Läufer f4 und der Bauer b2 angegriffen.}
          Bd2 Qxb2 {Bauer zurück, und der Turm a1 ist angegriffen.}
          Bc3 Bb4 {Der entscheidende Zug! Der Läufer c3 ist an den König gefesselt und darf deine Dame nicht nehmen.}
          Qd2 Bxc3 {Tauschen. Nimmt Weiß mit dem Springer, schlägst du den Turm auf a1.}
          Qxc3 Qc1# {Matt! Die Dame d2 ist weg, und niemand bewacht mehr c1.}`,
      },
      {
        id: "sc3",
        name: "Weiß kennt die Falle: 6.Sc3",
        intro:
          "Die richtige Antwort von Weiß. Jetzt musst du genau spielen und deine Dame in Sicherheit bringen. Weiß steht besser, aber die Partie geht weiter.",
        moves: `
          d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Bd2 Qxb2 Nc3 Bb4 {Der einzige gute Zug. Er bremst den Springer c3, der sonst nach b5 oder d5 springt.}
          Rb1 Qa3 {Die Dame weicht aus und deckt den Läufer b4.}
          Rb3 Qa5 {Noch einmal ausweichen. Der Läufer bleibt gedeckt.}
          a3 Bxc3 {Tauschen, bevor der Läufer verloren geht.}
          Bxc3 Qc5 {Raus aus dem Angriff des Läufers. Danach kommt …Sge7 und die Rochade.}`,
      },
      {
        id: "sbd2",
        name: "Weiß vergisst den Läufer",
        intro: "Auf …Db4+ stellt Weiß oft den Springer nach d2. Dann nimmst du einfach den Läufer auf f4.",
        moves: `
          d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Nbd2 Qxf4 {Figur gewonnen! Der Läufer f4 war ungedeckt.}
          e3 Qb4 {In Ruhe zurückziehen. Du hast eine Figur für einen Bauern mehr.}`,
      },
      {
        id: "dd2",
        name: "Weiß deckt mit der Dame: 5.Dd2",
        intro:
          "Auch die Dame auf d2 hilft Weiß nicht. Du nimmst b2 und fesselst danach die Dame an den König.",
        moves: `
          d4 e5 dxe5 Nc6 Nf3 Qe7 Bf4 Qb4+ Qd2 Qxb2 {Nicht die Damen tauschen! Du nimmst den Bauern und greifst den Turm a1 an.}
          Qc3 Bb4 {Die Dame ist an den König gefesselt und kann nicht auf b2 nehmen.}
          Qxb4 Nxb4 {Dame gewonnen, für nur einen Läufer.}`,
      },
      {
        id: "frueh-sc3",
        name: "Weiß entwickelt sich mit 4.Sc3",
        intro: "Deckt Weiß e5 nicht, holst du den Bauern zurück. Danach steht es ungefähr ausgeglichen.",
        moves: `
          d4 e5 dxe5 Nc6 Nf3 Qe7 Nc3 Nxe5 {Bauer zurück.}
          Nxe5 Qxe5 {Zurückschlagen. Die Dame steht im Zentrum sicher.}
          e4 Bb4 {Fesselt den Springer c3, der e4 deckt.}
          Bd2 Nf6 {Entwickelt sich und greift e4 an.}
          Bd3 d5 {Der Bauer e4 ist gefesselt und darf nicht schlagen. Danach rochierst du.}`,
      },
      {
        id: "dd5",
        name: "Weiß verteidigt mit 4.Dd5",
        intro:
          "Weiß hält den Bauern mit der Dame fest. Du gibst ihn ganz her und entwickelst dich dafür mit Tempo.",
        moves: `
          d4 e5 dxe5 Nc6 Nf3 Qe7 Qd5 f6 {Greift e5 noch einmal an.}
          exf6 Nxf6 {Entwicklung mit Tempo: Die Dame d5 ist angegriffen.}
          Qb3 d5 {Besetzt das Zentrum und öffnet den Läufer c8.}
          Bg5 Bd7 {Macht die lange Rochade frei.}
          e3 O-O-O {König sicher, und der Turm steht im Zentrum. Du hast einen Bauern weniger, aber aktive Figuren.}`,
      },
      {
        id: "f4",
        name: "Weiß deckt mit 3.f4",
        intro: "Der Zug f4 schwächt den weißen König. Du öffnest die Stellung und nutzt die e-Linie.",
        moves: `
          d4 e5 dxe5 Nc6 f4 d6 {Öffnet Linien für deine Figuren.}
          exd6 Bxd6 {Mit dem Läufer zurückschlagen. Er zielt auf f4.}
          Nf3 Qe7 {Die Dame schaut die offene e-Linie hinunter zum König.}
          e3 Bxf4 {Bauer zurück! Der Bauer e3 ist an den König gefesselt und darf nicht schlagen.}`,
      },
      {
        id: "d5",
        name: "Weiß schiebt vorbei: 2.d5",
        intro:
          "Weiß nimmt nicht an. Dein Läufer bekommt die schöne Diagonale nach f2, und dort schlägst du bald zu.",
        moves: `
          d4 e5 d5 Bc5 {Der Läufer zielt auf f2, den schwächsten Punkt von Weiß.}
          e4 d6 {Deckt e5 und öffnet den Läufer c8.}
          Nf3 Nf6 {Entwickelt sich und greift e4 an.}
          Nc3 Ng4 {Springer und Läufer greifen zusammen f2 an. Nur der König deckt den Punkt.}
          Be3 Nxe3 {Schlag den Verteidiger.}
          fxe3 Bxe3 {Bauer gewonnen, und der weiße König findet kaum noch Schutz.}`,
      },
      {
        id: "sf3",
        name: "Weiß lehnt ab mit 2.Sf3",
        intro: "Du jagst den Springer mit deinen Bauern über das Brett. Passt Weiß nicht auf, fängst du ihn.",
        moves: `
          d4 e5 Nf3 e4 {Vorbei mit Tempo. Der Springer muss ziehen.}
          Ne5 d6 {Greift den Springer gleich wieder an.}
          Nc4 d5 {Und noch einmal. Du gewinnst Raum mit jedem Zug.}
          Ne5 f6 {Gefangen! Der Springer hat kein sicheres Feld mehr.}
          Ng4 Bxg4 {Springer gewonnen.}`,
      },
      {
        id: "e3",
        name: "Weiß spielt ruhig mit 2.e3",
        intro: "Weiß hält d4 einfach fest. Du tauschst, baust dich gesund auf und hast keine Probleme.",
        moves: `
          d4 e5 e3 exd4 {Tauschen. So hast du keinen Bauern geopfert.}
          exd4 d5 {Besetzt das Zentrum und öffnet den Läufer c8.}
          Nf3 Nf6 {Normale Entwicklung.}
          Bd3 Bd6 {Der Läufer zielt auf den Königsflügel.}
          O-O O-O {König in Sicherheit.}
          Bg5 Bg4 {Fesselt den Springer f3, genau wie Weiß deinen. Es steht ausgeglichen.}`,
      },
    ],
  },
  {
    id: "alapin",
    name: "Gegen Sizilianisch: Alapin",
    side: "w",
    families: ["Sicilian Defense"],
    intro: "Gegen 1…c5 spielst du mit 2.c3 deinen gewohnten Plan: c3 und d4 für ein starkes Zentrum.",
    lines: [
      {
        id: "d5",
        name: "Schwarz spielt 2…d5",
        intro: "Schwarz holt die Dame früh raus. Du bekommst ein freies Spiel mit einem Einzelbauern auf d4.",
        moves: `
          e4 {Wie immer: Zentrum besetzen.}
          c5 c3 {Bereitet d4 vor. Nach …cxd4 schlägst du mit dem Bauern zurück.}
          d5 exd5 {Nimm den Bauern.}
          Qxd5 d4 {Zentrum besetzen. Sc3 geht wegen des Bauern c3 nicht, aber das macht nichts.}
          Nf6 Nf3 {Entwickeln und d4 decken.}
          e6 Bd3 {Der Läufer zielt auf den Königsflügel.}
          Nc6 O-O {König sicher.}
          cxd4 cxd4 {Jetzt ist c3 frei für den Springer.}
          Be7 Nc3 {Entwicklung mit Tempo gegen die Dame.}`,
      },
      {
        id: "sf6",
        name: "Schwarz spielt 2…Sf6",
        intro: "Schwarz greift e4 an. Du schiebst vorbei und jagst den Springer.",
        moves: `
          e4 c5 c3 Nf6 e5 {Vorbei mit Tempo. Der Springer muss ziehen.}
          Nd5 d4 {Zentrum aufbauen.}
          cxd4 Nf3 {Erst entwickeln. Den Bauern holst du gleich zurück.}
          Nc6 cxd4 {Jetzt zurückschlagen.}
          d6 Bc4 {Greift den Springer d5 an.}
          Nb6 Bb5 {Fesselt den Springer c6 und hält den Druck.}`,
      },
      {
        id: "d6",
        name: "Schwarz spielt 2…d6",
        intro: "Schwarz lässt dich das Zentrum bauen. Nimm es und halte es fest.",
        moves: `
          e4 c5 c3 d6 d4 {Das volle Zentrum.}
          Nf6 Bd3 {Deckt e4 und entwickelt sich.}
          cxd4 cxd4 {Zwei Bauern nebeneinander im Zentrum.}
          g6 Nf3 {Entwickeln.}
          Bg7 h3 {Verhindert …Lg4.}
          O-O O-O {König sicher.}
          Nc6 Nc3 {Alles steht ideal.}`,
      },
      {
        id: "e6",
        name: "Schwarz spielt 2…e6",
        intro: "Es entsteht eine Art Französisch. Du gewinnst Raum mit e5 und stützt d4.",
        moves: `
          e4 c5 c3 e6 d4 {Zentrum besetzen.}
          d5 e5 {Raumgewinn. Die Bauernkette zeigt auf den Königsflügel.}
          Nc6 Nf3 {Deckt d4.}
          Qb6 a3 {Bereitet b4 vor und nimmt Schwarz den Druck auf d4.}
          Nh6 b4 {Raum am Damenflügel. Der Läufer kommt nach b2.}
          cxd4 cxd4 {Zurückschlagen.}
          Nf5 Bb2 {Deckt d4 ein weiteres Mal. Dein Zentrum hält.}`,
      },
    ],
  },
  {
    id: "daenisches-gambit",
    name: "Dänisches Gambit",
    side: "w",
    families: ["Danish Gambit"],
    intro:
      "Nach 1.e4 e5 2.d4 exd4 3.c3 opferst du bis zu zwei Bauern. Dafür zielen deine Läufer auf den schwarzen König, bevor Schwarz entwickelt ist. Bei genauem Spiel steht Schwarz etwas besser, aber ein einziger Fehler kostet oft die Partie.",
    lines: [
      {
        id: "zwei-d5",
        name: "Beide Bauern genommen: 5…d5",
        intro:
          "Die bekannteste Verteidigung: Schwarz gibt einen Bauern zurück. Mit einem kleinen Trick holst du auch den zweiten, danach steht es ausgeglichen.",
        moves: `
          e4 {Wie immer: Zentrum besetzen.}
          e5 d4 {Greift e5 an und öffnet das Zentrum sofort.}
          exd4 c3 {Das Gambit! Du bietest einen Bauern an, damit deine Figuren schnell ins Spiel kommen.}
          dxc3 Bc4 {Noch ein Bauer als Angebot. Der Läufer zielt auf f7.}
          cxb2 Bxb2 {Beide Läufer zielen jetzt auf den Königsflügel. Dafür hast du zwei Bauern gegeben.}
          d5 Bxd5 {Mit dem Läufer nehmen. Er zielt weiter auf f7.}
          Nf6 Bxf7+ {Der Trick! Der König muss schlagen, und deine Dame hat freie Sicht auf d8.}
          Kxf7 Qxd8 {Dame genommen. Aber Vorsicht, Schwarz hat noch eine Antwort.}
          Bb4+ Qd2 {Schwarz holt sich die Dame zurück. So tauschst du sie gegen den Läufer und verlierst nichts.}
          Bxd2+ Nxd2 {Zurückschlagen und dabei entwickeln. Die Bauern sind wieder gleich.}
          Re8 f3 {Deckt e4 fest ab.}
          Nc6 Ne2 {Macht die Rochade frei. Es steht ausgeglichen.}`,
      },
      {
        id: "lb4",
        name: "Schwarz gibt Schach mit 5…Lb4+",
        intro:
          "Du stellst den Springer dazwischen und richtest Dame und Läufer auf g7. Ein falscher Zug, und es ist matt.",
        moves: `
          e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Bb4+ Nc3 {Das Schach mit Entwicklung abwehren.}
          Nf6 Qb3 {Greift den Läufer b4 an und zielt zusammen mit dem Läufer c4 auf f7.}
          Bxc3+ Qxc3 {Mit der Dame zurückschlagen. Dame und Läufer zielen jetzt gemeinsam auf g7.}
          O-O Nf3 {Entwickeln und lauern: Nur der Springer f6 schützt g7. Er darf nicht mehr weg.}
          Nxe4 Qxg7# {Matt! Der Läufer b2 deckt die Dame.}`,
      },
      {
        id: "dg5",
        name: "Die gierige Dame: …Dg5",
        intro:
          "Schwarz will schnell g2 holen. Du entwickelst dich mit Tempo und fängst die Dame mit einer Gabel.",
        moves: `
          e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Bb4+ Nc3 Qg5 Nf3 {Lass g2 ruhig stehen. Du greifst die Dame an und entwickelst dich.}
          Qxg2 Rg1 {Noch ein Angriff auf die Dame, und der Turm steht auf der offenen Linie.}
          Qh3 Bxf7+ {Lockt den König nach f7.}
          Kxf7 Ng5+ {Gabel auf König und Dame!}
          Kf8 Nxh3 {Dame gewonnen.}`,
      },
      {
        id: "sf6",
        name: "Schwarz nimmt auch e4",
        intro:
          "Nach 5…Sf6 6.Sc3 darf Schwarz nicht auf e4 nehmen. Der bekannte Gabeltrick mit …d5 klappt hier nicht.",
        moves: `
          e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 Nf6 Nc3 {Deckt e4 und entwickelt sich.}
          Nxe4 Nxe4 {Einfach nehmen, du hast eine Figur gewonnen.}
          d5 Bxd5 {Schwarz hoffte auf die Bauerngabel. Aber deine Dame deckt den Läufer auf d5.}
          c6 Bxf7+ {Wieder der Trick: Der König muss schlagen, und die d-Linie ist frei.}
          Kxf7 Qxd8 {Dame genommen. Auch nach …Lb4+ und Dd2 bleibt dir eine Figur mehr.}`,
      },
      {
        id: "lg4",
        name: "Schwarz spielt 5…d6 und …Lg4",
        intro:
          "Die Fesselung sieht natürlich aus, ist aber ein Fehler. Du opferst auf f7 und gewinnst die Dame oder eine Figur.",
        moves: `
          e4 e5 d4 exd4 c3 dxc3 Bc4 cxb2 Bxb2 d6 Nf3 {Entwickelt sich. Bald kannst du rochieren.}
          Bg4 Bxf7+ {Das Opfer! Der König wird herausgezogen.}
          Kxf7 Ne5+ {Der Springer gibt Schach und greift den Läufer g4 an. Weicht der König aus, nimmst du auf g4.}
          dxe5 Qxd8 {Der Bauer hat die d-Linie geöffnet, und du nimmst die Dame.}`,
      },
      {
        id: "ein-bauer",
        name: "Schwarz nimmt nur einen Bauern",
        intro: "Schwarz lässt b2 stehen und spielt 4…d6. Du holst dir c3 zurück und greifst f7 an.",
        moves: `
          e4 e5 d4 exd4 c3 dxc3 Bc4 d6 Nxc3 {Bauer zurück, und der Springer steht gleich gut. Du hast nur einen Bauern weniger.}
          Nc6 Nf3 {Entwickeln und die Rochade vorbereiten.}
          Nf6 Qb3 {Dame und Läufer greifen zusammen f7 an.}
          Qd7 O-O {König sicher. Auf …Sa5 gehst du mit der Dame nach b5.}`,
      },
      {
        id: "d5",
        name: "Schwarz lehnt ab mit 3…d5",
        intro: "Die solideste Antwort. Du bekommst freies Spiel und einen Bauern auf d4, den du gut stützt.",
        moves: `
          e4 e5 d4 exd4 c3 d5 exd5 {Nimm den Bauern.}
          Qxd5 cxd4 {Zurückschlagen. Kein Bauer ist geopfert, und du hast einen im Zentrum.}
          Nc6 Nf3 {Entwickelt sich und deckt d4.}
          Bg4 Be2 {Löst die Fesselung und macht die Rochade frei.}
          Nf6 Nc3 {Entwicklung mit Tempo gegen die Dame.}
          Bb4 O-O {König sicher. Jetzt droht der Springer wirklich, die Dame zu schlagen.}
          Bxc3 bxc3 {Zurückschlagen. Der Bauer c3 stützt d4, und du hast das Läuferpaar.}`,
      },
      {
        id: "sf6-e5",
        name: "Schwarz lehnt ab mit 3…Sf6",
        intro:
          "Schwarz greift e4 an. Du schiebst vorbei, jagst den Springer und stellst die Dame ins Zentrum.",
        moves: `
          e4 e5 d4 exd4 c3 Nf6 e5 {Vorbei mit Tempo. Der Springer muss ziehen.}
          Nd5 Qxd4 {Bauer zurück, und der Springer d5 ist angegriffen.}
          Nb6 Nf3 {Entwickeln und e5 decken.}
          Nc6 Qe4 {Die Dame weicht aus und deckt e5.}
          d5 exd6+ {En passant! Der Bauer schlägt im Vorbeigehen und öffnet die e-Linie: Schach durch die Dame.}`,
      },
    ],
  },
  {
    id: "gegen-skandinavisch",
    name: "Gegen Skandinavisch: 2.exd5",
    side: "w",
    families: ["Scandinavian Defense"],
    intro:
      "Gegen 1…d5 schlägst du einfach auf d5. Nimmt die Dame zurück, greifst du sie mit Sc3 an und entwickelst dich, während sie wieder ziehen muss.",
    lines: [
      {
        id: "da5",
        name: "Hauptlinie mit 3…Da5",
        intro: "Du entwickelst alle Figuren und stellst mit Ld2 und Sd5 eine kleine Falle gegen die Dame.",
        moves: `
          e4 {Wie immer: Zentrum besetzen.}
          d5 exd5 {Nimm den Bauern. Das ist der beste Zug, e5 oder d3 geben den Vorteil ab.}
          Qxd5 Nc3 {Entwicklung mit Tempo: Die Dame ist angegriffen und muss noch einmal ziehen.}
          Qa5 d4 {Zentrum besetzen. Beide Läufer haben jetzt freie Bahn.}
          Nf6 Nf3 {Entwickelt sich und deckt d4.}
          c6 Bc4 {Der Läufer zielt auf f7. Danach kannst du rochieren.}
          Bf5 Bd2 {Zielt durch den Springer c3 auf die Dame. Zieht der Springer weg, ist sie angegriffen.}
          e6 Nd5 {Der Abzug! Der Läufer greift die Dame an. Nimmt Schwarz mit dem Bauern auf d5, schlägst du die Dame.}
          Qd8 Nxf6+ {Tauscht den wichtigsten Verteidiger des Königsflügels.}
          Qxf6 Qe2 {Macht den Weg für die lange Rochade frei und bereitet d5 vor.}`,
      },
      {
        id: "dd8",
        name: "Die Dame geht zurück: 3…Dd8",
        intro:
          "Schwarz hat mit der Dame Zeit verloren. Du entwickelst dich schneller und fragst den Läufer g4 mit h3.",
        moves: `
          e4 d5 exd5 Qxd5 Nc3 Qd8 d4 {Zentrum besetzen. Du hast schon einen Springer entwickelt, Schwarz noch nichts.}
          Nf6 Nf3 {Entwickelt sich und deckt d4.}
          Bg4 h3 {Frag den Läufer: Tauschen oder weggehen?}
          Bxf3 Qxf3 {Mit der Dame zurückschlagen. Sie greift sofort b7 an.}
          c6 Be3 {Wichtig: Der Springer f3 ist weg, also braucht d4 eine neue Deckung.}
          e6 Bd3 {Der Läufer zielt auf h7.}
          Nbd7 O-O {König sicher. Du hast das Läuferpaar und mehr Raum.}`,
      },
      {
        id: "dd6",
        name: "Die moderne Variante 3…Dd6",
        intro: "Auf d6 schaut die Dame auf d4. Du deckst den Bauern gut und entwickelst dich in Ruhe.",
        moves: `
          e4 d5 exd5 Qxd5 Nc3 Qd6 d4 {Zentrum besetzen. Die Dame kann hier nicht nehmen, deine Dame deckt d4.}
          Nf6 Nf3 {Entwickelt sich und deckt d4 noch einmal.}
          c6 Bd3 {Der Läufer zielt auf h7, und die Rochade ist frei.}
          Bg4 Be3 {Deckt d4. Der Springer f3 ist gefesselt und allein zu wenig.}
          e6 h3 {Frag den Läufer, wohin er will.}
          Bh5 Qe2 {Die Dame deckt den Springer f3, und du kannst jetzt lang rochieren.}`,
      },
      {
        id: "de5",
        name: "Das Damenschach 3…De5+",
        intro:
          "Sieht gefährlich aus, ist es aber nicht. Du stellst den Läufer dazwischen und jagst die Dame weiter.",
        moves: `
          e4 d5 exd5 Qxd5 Nc3 Qe5+ Be2 {Ruhig dazwischenstellen. Die Dame steht auf e5 schlecht und muss bald wieder ziehen.}
          Bg4 d4 {Greift die Dame an. Den Läufer e2 darf Schwarz ruhig tauschen.}
          Bxe2 Ngxe2 {Mit diesem Springer schlagen. Die Rochade ist frei, und die Dame ist weiter angegriffen.}
          Qa5 O-O {König sicher. Schwarz hat bisher nur mit der Dame gespielt.}
          Nf6 d5 {Raumgewinn. Der Bauer nimmt dem Springer b8 das Feld c6.}`,
      },
      {
        id: "dc6",
        name: "Die Damenfalle: 3…Dc6",
        intro: "Geht die Dame nach c6, gewinnst du sie sofort. Diesen Trick solltest du nie verpassen.",
        moves: `
          e4 d5 exd5 Qxd5 Nc3 Qc6 Bb5 {Fesselt die Dame an den König! Sie kommt nicht mehr weg.}
          Qxb5 Nxb5 {Du hast die Dame für einen Läufer gewonnen. Außerdem droht Sxc7+ mit Gabel auf König und Turm.}
          Na6 Nf3 {Schwarz hat c7 gedeckt. Jetzt einfach entwickeln, du stehst klar auf Gewinn.}
          c6 Nc3 {Zurück auf ein sicheres Feld. Danach folgen Rochade und d4.}`,
      },
      {
        id: "sf6",
        name: "Schwarz spielt 2…Sf6",
        intro: "Schwarz will mit dem Springer zurückschlagen. Du lässt ihn und baust dir ein großes Zentrum.",
        moves: `
          e4 d5 exd5 Nf6 d4 {Halte den Bauern d5 nicht krampfhaft fest. Ein starkes Zentrum ist mehr wert.}
          Nxd5 c4 {Greift den Springer an und gewinnt Raum.}
          Nb6 Nf3 {Entwickelt sich und deckt d4.}
          g6 Nc3 {Der zweite Springer kommt ins Spiel und kontrolliert d5.}
          Bg7 h3 {Verhindert …Lg4. So bleibt der Springer f3 ein sicherer Schutz für d4.}
          O-O Be3 {Noch ein Verteidiger für d4.}
          Nc6 Be2 {Macht die Rochade frei.}
          e5 d5 {Vorbeischieben statt tauschen. Der Springer c6 muss weichen.}`,
      },
    ],
  },
  {
    id: "gegen-carokann",
    name: "Gegen Caro-Kann: Abtausch",
    side: "w",
    families: ["Caro Kann Defense"],
    intro:
      "Gegen 1…c6 tauschst du auf d5 und stellst den Läufer nach d3. Fast immer dieselben Züge: Ld3, c3, Lf4, Sf3 und Rochade. Leicht zu merken und sicher.",
    lines: [
      {
        id: "lg4",
        name: "Hauptlinie mit …Lg4",
        intro: "Schwarz bringt den Läufer nach g4. Du weichst mit der Dame nach b3 aus und greifst b7 an.",
        moves: `
          e4 {Wie immer: Zentrum besetzen.}
          c6 d4 {Das volle Zentrum, wenn man dich lässt.}
          d5 exd5 {Tauschen. So bekommst du eine klare Stellung ohne viel Theorie.}
          cxd5 Bd3 {Das beste Feld. Der Läufer zielt auf h7 und lässt …Lf5 nicht zu.}
          Nc6 c3 {Deckt d4 fest ab.}
          Nf6 Bf4 {Der Läufer kommt raus und kontrolliert e5.}
          Bg4 Qb3 {Weg aus der Diagonale des Läufers, und b7 ist angegriffen.}
          Qd7 Nd2 {Entwickelt sich und bereitet Sgf3 vor.}
          e6 Ngf3 {Schlägt der Läufer jetzt, nimmt der andere Springer zurück. Deine Bauern bleiben heil.}
          Bxf3 Nxf3 {Mit dem Springer zurückschlagen. Er schaut nach e5.}
          Bd6 Bxd6 {Der Tausch ist gut für dich, danach hat Schwarz weniger Kontrolle über e5.}
          Qxd6 O-O {König sicher. Dein Plan: Te1 und Se5.}`,
      },
      {
        id: "e6",
        name: "Schwarz sperrt den Läufer ein (…e6)",
        intro:
          "Nach …e6 kommt der Läufer c8 schwer ins Spiel. Du setzt einen Springer nach e5 und stellst eine Falle.",
        moves: `
          e4 c6 d4 d5 exd5 cxd5 Bd3 Nf6 c3 {Deckt d4, bevor Schwarz ihn angreift.}
          e6 Bf4 {Dein Läufer steht draußen, der schwarze auf c8 ist eingesperrt.}
          Bd6 Bxd6 {Tauschen. Schwarz behält den schlechten Läufer.}
          Qxd6 Nf3 {Entwickelt sich und kontrolliert e5.}
          Nc6 O-O {König in Sicherheit.}
          O-O Re1 {Der Turm stützt das Feld e5.}
          Bd7 Ne5 {Der Vorposten. Tauscht Schwarz hier, wird es teuer.}
          Nxe5 dxe5 {Bauerngabel! Dame und Springer sind gleichzeitig angegriffen.}`,
      },
      {
        id: "g6",
        name: "Schwarz spielt …g6",
        intro: "Mit …g6 will Schwarz …Lf5 vorbereiten. Du entwickelst dich normal und behältst e5 im Blick.",
        moves: `
          e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 g6 Nf3 {Entwickelt sich und kontrolliert e5.}
          Bg7 O-O {König in Sicherheit.}
          Nf6 Bf4 {Derselbe Aufbau wie immer.}
          O-O Nbd2 {Der letzte Springer kommt. Er stützt f3 und e4.}
          Nh5 Be3 {Einfach ausweichen. Der Springer steht am Rand nicht gut.}`,
      },
      {
        id: "dc7",
        name: "Schwarz verhindert Lf4 mit …Dc7",
        intro: "Die Dame nimmt dir das Feld f4. Dafür nimmst du Schwarz mit h3 das Feld g4.",
        moves: `
          e4 c6 d4 d5 exd5 cxd5 Bd3 Nc6 c3 Qc7 h3 {Lf4 geht nicht, also nimmst du dem Läufer c8 sein bestes Feld g4.}
          Nf6 Nf3 {Entwickeln. Niemand kann den Springer jetzt fesseln.}
          g6 O-O {König in Sicherheit.}
          Bg7 Re1 {Der Turm geht auf die offene Linie und kontrolliert e5.}
          O-O Be3 {Der Läufer entwickelt sich und stützt d4.}`,
      },
      {
        id: "dxd5",
        name: "Schwarz schlägt mit der Dame",
        intro:
          "Viele nehmen auf d5 mit der Dame zurück. Dann spielst du wie gegen Skandinavisch, und auf …Lg4 gibt es einen starken Trick.",
        moves: `
          e4 c6 d4 d5 exd5 Qxd5 Nc3 {Entwicklung mit Tempo gegen die Dame.}
          Qd8 Nf3 {Entwickelt sich und deckt d4.}
          Nf6 Bc4 {Der Läufer zielt auf f7. Achte ab jetzt auf den Trick dort.}
          Bg4 Bxf7+ {Der Trick! Du gibst den Läufer her und holst dir gleich den auf g4.}
          Kxf7 Ne5+ {Gabel auf König und Läufer.}
          Kg8 Nxg4 {Figur zurück. Du hast einen Bauern mehr, und der König steht schlecht.}
          Nxg4 Qxg4 {Zurückschlagen. Die Dame schaut schon nach e6.}
          Qxd4 Qe6# {Matt! Der König hat kein Feld, weil seine eigenen Figuren im Weg stehen.}`,
      },
    ],
  },
  {
    id: "gegen-franzoesisch",
    name: "Gegen Französisch: Vorstoß",
    side: "w",
    families: ["French Defense"],
    intro:
      "Gegen 1…e6 schiebst du nach d4 und e5. Du hast mehr Raum, und der Läufer c8 ist hinter seinen eigenen Bauern eingesperrt. Schwarz greift d4 an, du hältst den Bauern mit c3 und Sf3.",
    lines: [
      {
        id: "db6",
        name: "Hauptlinie mit …Db6",
        intro: "Schwarz drückt auf d4 und b2. Du antwortest mit a3 und b4 und gewinnst Raum am Damenflügel.",
        moves: `
          e4 {Wie immer: Zentrum besetzen.}
          e6 d4 {Das volle Zentrum.}
          d5 e5 {Vorbeischieben. Der Bauer nimmt dem Springer g8 das Feld f6.}
          c5 c3 {Deckt d4. Tauscht Schwarz, schlägst du mit dem Bauern zurück.}
          Nc6 Nf3 {Entwickelt sich und deckt d4 noch einmal.}
          Qb6 a3 {Bereitet b4 vor und nimmt Schwarz das Feld b4.}
          Nh6 b4 {Raum am Damenflügel. Der Druck auf d4 lässt nach.}
          cxd4 cxd4 {Zurückschlagen, die Bauernkette bleibt stehen.}
          Nf5 Bb2 {Deckt d4 ein weiteres Mal.}
          Bd7 g4 {Vertreibt den Springer, der auf d4 drückt.}
          Nfe7 Nc3 {Alles gedeckt. Du hast auf beiden Seiten mehr Raum.}`,
      },
      {
        id: "c4",
        name: "Schwarz schließt mit …c4",
        intro: "Mit …c4 gibt Schwarz den Druck auf d4 auf. Du rochierst und spielst danach am Königsflügel.",
        moves: `
          e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6 a3 c4 Nbd2 {d4 ist nicht mehr in Gefahr. Entwickle dich in Ruhe.}
          Na5 Be2 {Macht die Rochade frei.}
          Bd7 O-O {König in Sicherheit.}
          Ne7 Re1 {Macht f1 frei. Der Springer geht über f1 nach g3, zum Königsflügel.}`,
      },
      {
        id: "ld7",
        name: "Schwarz spielt …Ld7",
        intro:
          "Schwarz entwickelt sich ohne …Db6. Du rochierst, und wer dann auf d4 zu gierig ist, verliert eine Figur.",
        moves: `
          e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Bd7 Be2 {Hier noch nicht Ld3. Auf e2 bleibt die Linie der Dame nach d4 offen.}
          Nge7 O-O {König in Sicherheit.}
          cxd4 cxd4 {Zurückschlagen.}
          Nf5 Nc3 {Das Feld c3 ist frei geworden. Der Springer drückt auf d5.}
          Be7 Bd3 {Greift den Springer f5 an. d4 ist jetzt eine Falle.}
          Nfxd4 Nxd4 {Tauschen.}
          Nxd4 Qg4 {Doppelangriff auf den Springer d4 und den Bauern g7.}`,
      },
      {
        id: "damenfalle",
        name: "Die Damenfalle auf d4",
        intro:
          "Der Bauer d4 sieht ungedeckt aus. Schlägt die Dame dort zu, gewinnst du sie mit einem Abzugsschach.",
        moves: `
          e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Nge7 Bd3 {Der Läufer zielt auf h7 und versteckt deine Dame auf der d-Linie.}
          cxd4 cxd4 {Zurückschlagen.}
          Qb6 Nc3 {Entwickeln. d4 brauchst du nicht zu decken, das ist die Falle.}
          Nxd4 Nxd4 {Tauschen.}
          Qxd4 Bb5+ {Abzugsschach! Der Läufer gibt Schach und macht die d-Linie für deine Dame frei.}
          Nc6 Qxd4 {Dame gewonnen.}`,
      },
      {
        id: "tausch",
        name: "Schwarz tauscht früh auf d4",
        intro: "Nach dem frühen Tausch ist c3 frei für deinen Springer. Das macht dir das Leben leichter.",
        moves: `
          e4 e6 d4 d5 e5 c5 c3 cxd4 cxd4 {Mit dem Bauern zurückschlagen. Das Feld c3 ist jetzt frei.}
          Nc6 Nf3 {Entwickelt sich und deckt d4.}
          Qb6 Nc3 {Das beste Feld für den Springer. b2 deckt der Läufer c1.}
          Bd7 Be2 {Nicht Ld3, sonst fehlt die Dame als Deckung für d4.}
          Nge7 O-O {König in Sicherheit.}
          Nf5 Na4 {Vertreibt die Dame, denn d4 war dreimal angegriffen.}`,
      },
      {
        id: "laeuferopfer",
        name: "Das Läuferopfer auf h7",
        intro:
          "Rochiert Schwarz zu früh, opferst du auf h7 und setzt matt. Geht der König nach …Kxh7 und Sg5+ nach g6 statt nach g8, greifst du mit h4 weiter an.",
        moves: `
          e4 e6 d4 d5 e5 c5 c3 cxd4 cxd4 Bb4+ Nc3 {Das Schach mit Entwicklung abwehren.}
          Ne7 Nf3 {Entwickelt sich und schaut nach g5.}
          O-O Bd3 {Zielt auf h7. Kein Springer steht auf f6, der den Punkt deckt.}
          Nbc6 Bxh7+ {Das Opfer! Der König wird herausgezogen.}
          Kxh7 Ng5+ {Schach, und die Dame bekommt den Weg nach h5 frei.}
          Kg8 Qh5 {Droht Matt auf h7.}
          Re8 Qh7+ {Den König weiter treiben.}
          Kf8 Qh8+ {Nächstes Schach. Schwarz muss den Springer dazwischenstellen.}
          Ng8 Nh7+ {Der Springer nimmt f8 und f6 und treibt den König nach e7.}
          Ke7 Bg5+ {Jetzt greift auch der Läufer ein.}
          f6 Qxg7# {Matt!}`,
      },
    ],
  },
];

const COURSES_B = [
  {
    id: "drache",
    name: "Sizilianisch: Drachenvariante",
    side: "b",
    families: ["Sicilian Defense"],
    intro:
      "Mit Schwarz gegen 1.e4. Dein Läufer auf g7 ist der „Drachenläufer“: Er zielt über die lange Diagonale auf den weißen Damenflügel. Dazu kommt Druck über die halboffene c-Linie. Weiß greift oft am Königsflügel an, du am Damenflügel.",
    lines: [
      {
        id: "klassisch",
        name: "Klassisch (Weiß spielt Le2)",
        intro: "Weiß rochiert kurz und spielt ruhig. Du entwickelst alles und bereitest …d5 vor.",
        moves: `
          e4 c5 {Kämpft um d4, ohne …e5 zu spielen. So entsteht eine unsymmetrische Stellung mit Chancen für beide.}
          Nf3 d6 {Kontrolliert e5 und macht den Weg für den Springer nach f6 frei.}
          d4 cxd4 {Du tauschst einen Flügelbauern gegen einen Zentrumsbauern und bekommst die halboffene c-Linie.}
          Nxd4 Nf6 {Greift e4 an. Weiß muss mit dem Springer decken und kann nicht mehr c4 spielen.}
          Nc3 g6 {Der Drachenzug. Der Läufer kommt nach g7 auf die lange Diagonale.}
          Be2 Bg7 {Der Drachenläufer zielt über d4 bis nach b2.}
          O-O O-O {König in Sicherheit.}
          Be3 Nc6 {Entwickelt sich und drückt auf d4.}
          Nb3 Be6 {Der Läufer kontrolliert c4 und d5 und bereitet den Vorstoß …d5 vor.}
          f4 Qc8 {Die Dame deckt den Läufer, bremst f5 und macht d8 für den Turm frei.}`,
      },
      {
        id: "jugo-lc4",
        name: "Jugoslawischer Angriff mit 9.Lc4",
        intro:
          "Die schärfste Variante. Weiß rochiert lang und stürmt mit dem h-Bauern. Du greifst über die c-Linie an und stoppst den Sturm mit …h5.",
        moves: `
          e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 {Normal entwickeln. Spiel hier nie …Sg4: Darauf käme Lb5+ und du verlierst Material.}
          f3 O-O {Rochieren. Weiß will lang rochieren und am Königsflügel stürmen.}
          Qd2 Nc6 {Entwickelt sich und drückt auf d4.}
          Bc4 Bd7 {Verbindet Dame und Turm. Der Turm soll auf die c-Linie.}
          O-O-O Rc8 {Der Turm zielt auf c4 und c3. Dein Angriff läuft über die c-Linie.}
          Bb3 Ne5 {Der Springer will nach c4 und dort den wichtigen weißen Läufer abtauschen.}
          h4 h5 {Stoppt den Bauernsturm. Ohne …h5 ist Weiß zu schnell an deinem König.}`,
      },
      {
        id: "jugo-000",
        name: "Jugoslawischer Angriff mit 9.0-0-0",
        intro: "Verzichtet Weiß auf Lc4, schlägst du sofort im Zentrum mit …d5 zu.",
        moves: `
          e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Be3 Bg7 f3 O-O Qd2 Nc6 O-O-O d5 {Der Befreiungsschlag im Zentrum, bevor der weiße Angriff rollt.}
          exd5 Nxd5 {Zurückschlagen. Die Diagonale deines Läufers ist jetzt offen.}
          Nxc6 bxc6 {Die b-Linie öffnet sich gegen den weißen König.}
          Bd4 e5 {Vertreibt den Läufer. Deinen Drachenläufer willst du nicht tauschen.}
          Bc5 Be6 {Weiterentwickeln. Schlägt Weiß den Turm f8, bekommst du starken Angriff auf den schwarzen Feldern.}`,
      },
      {
        id: "levenfish",
        name: "Levenfish-Angriff (6.f4)",
        intro: "Weiß droht sofort e5. Die richtige Reihenfolge entschärft das.",
        moves: `
          e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 f4 Nc6 {Wichtig: erst den Springer entwickeln. Auf 6…Lg7 käme e5 mit Ärger.}
          Nxc6 bxc6 {Verstärkt dein Zentrum.}
          e5 Nd7 {Weicht aus und greift den Bauern e5 an.}
          exd6 exd6 {Zurückschlagen. Die Stellung ist ausgeglichen.}
          Be3 Be7 {Solide. Du rochierst als Nächstes.}`,
      },
      {
        id: "fianchetto",
        name: "Fianchetto (6.g3)",
        intro: "Weiß spielt ruhig mit g3 und Lg2. Du tauschst auf d4 und entwickelst dich mit Tempo.",
        moves: `
          e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 g3 Nc6 {Druck auf d4.}
          Bg2 Nxd4 {Tauschen. So lockst du die weiße Dame nach d4.}
          Qxd4 Bg7 {Entwicklung mit Drohung: Jeder Abzug des Springers f6 greift jetzt die Dame an.}
          O-O O-O {König in Sicherheit.}`,
      },
      {
        id: "gabeltrick",
        name: "Gabeltrick gegen 6.Lc4",
        intro:
          "Stellt Weiß den Läufer ungedeckt nach c4 und rochiert, gewinnst du mit einem kleinen Trick das Zentrum.",
        moves: `
          e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 g6 Bc4 Bg7 {Normal weiterentwickeln.}
          O-O O-O {Rochieren. Der Trick klappt erst, wenn dein König sicher steht.}
          h3 Nxe4 {Der Trick: Du gibst den Springer kurz her.}
          Nxe4 d5 {Bauerngabel! Läufer und Springer sind gleichzeitig angegriffen, du holst die Figur zurück.}
          Bd3 dxe4 {Figur zurück. Und jetzt schau auf den Springer d4.}
          Bxe4 Qxd4 {Der Springer war zweimal angegriffen, aber nur einmal gedeckt.}
          Qxd4 Bxd4 {Du hast eine Figur mehr.}`,
      },
    ],
  },
];

/** Alle Kurse in der Reihenfolge der Anzeige. */
export const OPENING_COURSES = [
  ...COURSES_B,
  ...[
    "italienisch",
    "daenisches-gambit",
    "gegen-skandinavisch",
    "gegen-carokann",
    "gegen-franzoesisch",
    "pirc",
    "skandinavisch",
    "carokann",
    "alapin",
    "london",
    "koenigsindisch",
    "englund",
  ].map((item) => COURSES_A.find((entry) => entry.id === item)),
];
