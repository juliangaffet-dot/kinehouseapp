// ── VIDEO LINKS (Gym + Warm Up + Campo) ────────────────────────────────────────
const VIDEO_LINKS = {
  "2 conos drill": "https://player.vimeo.com/video/336378278?byline=0&badge=0&portrait=0&title=0",
  "2 conos drill figura 8": "https://www.youtube.com/watch?v=JILjrTzqRWw&pp=ygUVMiBjb25lcyBzaHVmbGxlIGRyaWxs",
  "2 vallas + cajon 1p": "https://www.youtube.com/watch?v=cV4plDkSsPI&pp=ygUYaHVyZGxlIGp1bXAgdG8gYm94IDEgbGVn",
  "6 conos back pedal": "https://player.vimeo.com/video/429439086?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "6 conos crossover sprint": "https://player.vimeo.com/video/429439173?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "6 conos figura 8": "https://player.vimeo.com/video/429439173?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "6 conos sprint": "https://player.vimeo.com/video/429439317?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "6 conos sprint + shuffle": "https://player.vimeo.com/video/429439131?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "90/90 hip roll": "https://www.youtube.com/embed/X1g1dLD2I34?rel=0",
  "AFSM Hamstring banded prono": "https://youtu.be/wHd8jDVItYM",
  "AFSM hamstring Bridge": "https://www.youtube.com/watch?v=bKxbalKfN1c",
  "Aceleracion 10 mts": "https://player.vimeo.com/video/391881792?byline=0&badge=0&portrait=0&title=0",
  "Aceleracion 10 mts con banda": "https://player.vimeo.com/video/393361028?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Aceleracion 20 mts": "https://player.vimeo.com/video/393361048?byline=0&badge=0&portrait=0&title=0",
  "Aceleracion 5 mts partida baja": "https://player.vimeo.com/video/393182929?byline=0&badge=0&portrait=0&title=0",
  "Apertura con mancuerna": "https://www.youtube.com/watch?v=Nhvz9EzdJ4U&pp=ygUTY2hlc3QgZHVtYmJlbGwgZmx5cw%3D%3D",
  "Aterrizaje desde cajon": "https://www.youtube.com/watch?v=dJjnL3qvX0c&pp=ygURc3RlcCBkcm9wIGxhbmRpbmc%3D",
  "Aterrizaje desde cajon 1p": "https://www.youtube.com/watch?v=Xt5ealMAWP4&pp=ygUhc2luZ2xlIGxlZyBsYW5kaW5nIGZyb20gc3RlcCA1MGNt",
  "Back Pedal Sprint Estrella": "https://player.vimeo.com/video/336825156?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Back extension Iso hold": "https://www.youtube.com/watch?v=REv46CYcIRE&pp=ygUXYmFjayBleHRlbnNpb24gaXNvIGhvbGQ%3D",
  "Back pedal + sprint + cross over": "https://player.vimeo.com/video/336822259?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Back pedal - Crossover - Back pedal - Crossover": "https://player.vimeo.com/video/335613823?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Back pedal - Crossover - Sprint - Backpedal": "https://player.vimeo.com/video/335732356?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Backpedal +Crossover + Black pedal": "https://player.vimeo.com/video/336821780?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Backpedal +Crossover + Shuffle": "https://player.vimeo.com/video/336822127?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Backpedal - Shuffle - Backpedal - Shuffle": "https://player.vimeo.com/video/335525716?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Backpedal - Shuffle - Sprint - Shuffle": "https://player.vimeo.com/video/335525320?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Backpedal Sprint estrella": "https://player.vimeo.com/video/336823748?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Backpedal-Sprint-Backpedal-Inside Shuffle": "https://player.vimeo.com/video/335526325?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Backpedal-Sprint-Backpedal-Sprint": "https://player.vimeo.com/video/335523314?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Battle Rope": "https://www.youtube.com/shorts/k3d8XozZyQQ",
  "Bench Press Iso Push": "https://www.youtube.com/shorts/LXKwy423lW4",
  "Biceps Curl Db en Pared": "https://www.youtube.com/watch?v=dwJnlelh-Ss",
  "Biceps Curl Sentado Un brazo": "https://www.youtube.com/shorts/gVRX8Dh9pBs",
  "Biceps Curl TRX": "https://www.youtube.com/shorts/GEig9Ho7vPo",
  "Biceps Curl con Banda": "https://www.youtube.com/watch?v=0hZboUNuogA&pp=ygUYY3VybCBkZSBiaWNlcHMgd2l0aCBiYW5k",
  "Biceps Curl un brazo banco": "https://www.youtube.com/watch?v=enH6glsf-u4&pp=ygUXc2luZ2xlIGFybSBiaWNlcHMgY3VybCA%3D",
  "Bicho Muerto Con DB": "https://youtu.be/2wQ0UiciK7g",
  "Bicho Muerto Fit Ball": "https://www.youtube.com/shorts/GryKLAOPUG8",
  "Bicho Muerto Fit Ball mano/pies": "https://www.youtube.com/shorts/0d1I6DsY728",
  "Bicho Muerto Piernas extendidas": "https://www.youtube.com/watch?v=8WQf6BtJMko&pp=ygUWZGVhZCBidWcgbGVnIGV4dGVuc2lvbg%3D%3D",
  "Bicho Muerto con banda": "https://youtu.be/oVagCbMTaLI",
  "Bicho Muerto con discos": "https://www.youtube.com/shorts/sZKiyOeCXPQ",
  "Bicho muerto con banda en los pies": "https://youtu.be/SVRYIw-Nmfo",
  "Bicho muerto pared": "https://youtu.be/eQSfaW5-gLg",
  "Bird Dog Row": "https://www.youtube.com/watch?v=TASldKy5tak",
  "Bird dog": "https://youtu.be/vzU5xrs1gMQ",
  "Black pedal + freno 1p": "https://player.vimeo.com/video/431125035?byline=0&amp;amp;badge=0&amp;amp;portrait=0&amp;amp;title=0",
  "Black pedal + sprint": "https://player.vimeo.com/video/431125118?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Blackburns A": "https://www.youtube.com/shorts/f56WzBHQ68E",
  "Blackpedal + Crossover + Sprint": "https://player.vimeo.com/video/336822000?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Blackpedal + Sprint ida-vueta": "https://player.vimeo.com/video/336378278?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Blackpedal + shuffle + Blackpedal": "https://player.vimeo.com/video/336821425?byline=0&amp;amp;badge=0&amp;amp;portrait=0&amp;amp;title=0",
  "Blackpedal + shuffle + sprint": "https://player.vimeo.com/video/336821684?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Blackpedal + sprint + shuffle": "https://player.vimeo.com/video/336821554?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Bound 1p alternado": "https://www.youtube.com/shorts/uJ05i0-NNlc?feature=share",
  "Bound Lateral Posicion dividida": "https://www.youtube.com/watch?v=CLxDEqky8SE&pp=ygUbaGFsZiBrbmVlbGluZyBib3VuZCBsYXRlcmFs",
  "Bound Lateral doble contacto": "https://www.youtube.com/watch?v=5VUg0QeOjpc&pp=ygUgYm91bmQgbGF0ZXJhbCBkb3VibGUgY29udGFjdCA0NSA%3D",
  "Bound lateral salto vertical": "https://www.youtube.com/shorts/ur0ug-U19ik?feature=share",
  "Bounding": "https://player.vimeo.com/video/397230992?byline=0&badge=0&portrait=0&title=0",
  "Broad Jump": "https://youtu.be/vPQv1gmrfUo",
  "Broad Jump con MB": "https://youtu.be/IbY-vQd8Glk",
  "Broad jump 1 p": "https://youtu.be/dxHJ5vxeWYQ",
  "Broad jump 1 p doble": "https://youtu.be/r75zl3QCra8",
  "Broad jump asistido": "https://www.youtube.com/watch?v=rLo1rOb-q_I&pp=ygUYYmFuZCBhc3Npc3RlZCBicm9hZCBqdW1w",
  "Broad jump banda": "https://youtu.be/sm_WuNdTUtQ",
  "Broad jump doble": "https://youtu.be/lXyiqwNA5ZU",
  "Broad jump single leg catch": "https://www.youtube.com/shorts/Apyu6v2Zdg4",
  "Burpee": "https://www.youtube.com/shorts/EkK3oVBA__Q",
  "CMJ Rebound": "https://www.youtube.com/shorts/hjKQXQAhw5c?feature=share",
  "Camilla Cuadriceps": "https://www.youtube.com/watch?v=4ZDm5EbiFI8&pp=ygUVbWFjaGluZSBsZWcgZXh0ZW5zaW9u",
  "Chin ups": "https://youtu.be/nMngQ4nxUU0",
  "Chin ups asisitido banda": "https://youtu.be/Ss6Y9HpCdL0",
  "Chin ups excentrica": "https://www.youtube.com/watch?v=rILw6cx8JoA&pp=ygUdYWNlbnR1YXRlZCBlY2NlbnRyaWMgY2hpbiB1cHPSBwkJxQoBhyohjO8%3D",
  "Chop con banda": "https://youtu.be/6K_LpbTdseA",
  "Chop split Squat": "https://www.youtube.com/shorts/wMrtHf2VkfA",
  "Clamshell": "https://youtu.be/FhgJNgvyVVU",
  "Clamshell con banda": "https://youtu.be/ta5L-oWqNqA",
  "Clamshell con disco": "https://www.youtube.com/shorts/hxOLcIFa7_I",
  "Clean Pull Trap Bar": "https://youtu.be/TKFAYzW08VA",
  "Combinacion": "https://player.vimeo.com/video/336355349?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Copenaghe Plank Nivel 1": "https://www.youtube.com/watch?v=VxFQAMzRaQU&pp=ygUQY29wZW5oYWdlbiBwbGFuaw%3D%3D",
  "Copenaghe Plank Nivel 2": "https://www.youtube.com/watch?v=vFMCZiYSXVg&pp=ygUYY29wZW5oYWdlbiBwbGFuayBsZXZlbCAy",
  "Copenaghe plank level 3": "https://youtu.be/eiSBci8icnc",
  "Crossover + Spint + Crossover": "https://player.vimeo.com/video/336822408?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Crossover + freno": "https://player.vimeo.com/video/431125050?byline=0&amp;amp;badge=0&amp;amp;portrait=0&amp;amp;title=0",
  "Crossover Estrella": "https://player.vimeo.com/video/336823155?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Crunch": "https://youtu.be/UYnbT0sXNfo",
  "Crush Grip Buceps Curl": "https://youtu.be/at2g_OGyuDE",
  "Cuban Press": "https://www.youtube.com/watch?v=XpcOM9Np9LQ&pp=ygUUY3ViYW4gcHJlc3MgZHVtYmJlbGw%3D",
  "Curl Isquios con banda": "https://www.youtube.com/watch?v=yJMdgnhtKgI&pp=ygUbYmFuZGVkIHByb25lIGhhbXN0cmluZyBjdXJs",
  "Curl de Biceps DB Alternado": "https://youtu.be/o2Tma5Cek48",
  "Curl de Biceps Martillo Iso": "https://www.youtube.com/watch?v=dMwgojf7PJk&pp=ygUlaGFtbWVycyBiaWNlcGMgY3VybCBvbmUgYXJtIGlzb21ldHJpYw%3D%3D",
  "Curl de Biceps W": "https://youtu.be/b8nB33AAYJE",
  "Curl de Biceps con Barra": "https://www.youtube.com/watch?v=N5x5M1x1Gd0&pp=ygUTYmFyYmVsbCBiaWNlcHMgY3VybA%3D%3D",
  "Curl de Biceps martillo": "https://youtu.be/fM0TQLoesLs",
  "Curl de Biceps martillo alternado": "https://youtu.be/h46ccQsXDEk",
  "Curl de biceps inclinado": "https://youtu.be/aG7CXiKxepw",
  "Curl de isquio excentrico fitball": "https://youtu.be/0B6tRW3l7KE",
  "Curl de isquio fitball 1p": "https://www.youtube.com/shorts/GMF0T1wQtTs",
  "Curl de isquio slide": "https://youtu.be/UaecXxAgsKA",
  "Curl excentrico isquio slide": "https://youtu.be/PxSjp46Vhzk",
  "Curl excentrico isquio slide 1p": "https://youtu.be/SLRv1VZIpQs",
  "Curl excentrico isquio slide 1p (2)": "https://www.youtube.com/shorts/4gyBsdNG5Pk",
  "Curl isquio con Fitball": "https://youtu.be/U4GV6YY-Op0",
  "Curl isquio con TRX": "https://youtu.be/SGAosRdEjyg",
  "Curl nordico": "https://youtu.be/NfBGKhjedD8",
  "DB Press Inclinado 1 1/4": "https://youtu.be/-M_ABIyO1e8",
  "Deficit Push Ups": "https://www.youtube.com/shorts/xE5y-QW9Yts",
  "Devil Press": "https://www.youtube.com/watch?v=zlqEtAUds-I",
  "Diamante": "https://player.vimeo.com/video/376049641?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Dips": "https://youtu.be/JR0PUrVAFyA",
  "Dips Asistidos Banda": "https://youtu.be/lYNJ292qeu8",
  "Dips Asistidos con Cajon": "https://www.youtube.com/watch?v=23gJQsCMW9Y&pp=ygURYXNzaXN0ZWQgZGlwcyBib3g%3D",
  "Dips Banco": "https://youtu.be/XXvuYGCxpkk",
  "Dips con pies elevados": "https://www.youtube.com/watch?v=skTeMME0Mw8",
  "Double KB Squat Press": "https://www.youtube.com/watch?v=71rUo4KBmvU&pp=ygUQa2Igc3F1YXQgKyBwcmVzcw%3D%3D",
  "Drag shoulders Taps": "https://youtu.be/YqjEYKJYwIU",
  "Drop Jump": "https://youtu.be/LrZuW-sJPBo",
  "Drop Jump + Valla": "https://www.youtube.com/shorts/fTChbtnLR3w",
  "Drop Jump Split Stance": "https://www.youtube.com/watch?v=UubSPX-tawM&pp=ygUWc3BsaXQgc3RhbmNlIGRyb3AganVtcA%3D%3D",
  "Drop Jump al cajon": "https://youtu.be/Pppxa0EjM-w",
  "Drop Jump con salto horizontal": "https://youtu.be/rDaKt2UF4cM",
  "Drop Push Ups": "https://www.youtube.com/shorts/ZyvKuPUIm4s",
  "Drop jump bound lateral 1p": "https://youtu.be/YfZVdfkVxZM",
  "Espejo Shuffle": "https://player.vimeo.com/video/391900030?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Espinales con banda OH": "https://www.youtube.com/watch?v=Sn70zPVwTGk",
  "Estocada Laeral Estricta": "https://www.youtube.com/shorts/fFecTh8nbKg",
  "Estocada hacia adelante y atras": "https://www.youtube.com/watch?v=ZNVaG1qOH7A",
  "Estocada lateral Barra": "https://youtu.be/3M9Z5lh-Qfc",
  "Estocada lateral Goblet": "https://youtu.be/6DMXBtF_Spg",
  "Estocada lateral Landmine": "https://youtu.be/VTtLrBvHoJ8",
  "Estocada lateral slide": "https://www.youtube.com/watch?v=2rbLIlqnNhg&pp=ygUVc2xpZGVyIGxhdGVyYWwgbHVuZ2Vz",
  "Estocadas": "https://youtu.be/9gglI77Kzq8",
  "Estocadas Posteriores Barra": "https://youtu.be/fFdI96yZI18",
  "Estocadas Posteriores DB": "https://youtu.be/Q2k3kYbtOcI",
  "Estocadas Posteriores TRX": "https://www.youtube.com/watch?v=vS8ihPgpRDk&pp=ygUTcmV2ZXJzZSBsdW5ndWVzIHRyeA%3D%3D",
  "Estocadas caminadas kb": "https://youtu.be/OFSepehKEsg",
  "Estrella Bonus": "https://player.vimeo.com/video/336827153?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Extension Toracica en el cajon": "https://www.youtube.com/shorts/Ai3Y8tdIGro?feature=share",
  "Extensive L Hop": "https://youtu.be/3K2Eeqe3efU",
  "Extensive Lateral Hop": "https://www.youtube.com/shorts/-H3ahAMkrE8",
  "Extensive V Hop": "https://youtu.be/E7V0JHfFJ9I",
  "Extensive W Hop": "https://youtu.be/szPpNZeRxF8",
  "Face Pull DB en Banca": "https://www.youtube.com/watch?v=a_GcYbTILRY",
  "Face pull banda": "https://youtu.be/5jgKj8ColLg",
  "Figura 8": "https://player.vimeo.com/video/336823748?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Figura 8 desaceleracion": "https://player.vimeo.com/video/431125074?byline=0&amp;amp;badge=0&amp;amp;portrait=0&amp;amp;title=0",
  "Figura de 8": "https://player.vimeo.com/video/342989186?byline=0&amp;amp;badge=0&amp;amp;portrait=0&amp;amp;title=0",
  "Flexion cadera con rodilla extendida": "https://www.youtube.com/embed/JiKgkQGgTYI?rel=0",
  "Flexion de hombro banda circular": "https://www.youtube.com/shorts/i0RaR3tqDd0",
  "Floor Press 1b DB": "https://youtu.be/mzd-RUIZUvc",
  "Foward shuffle conos drills": "https://www.youtube.com/watch?v=MVbRxO36Kxs&pp=ygUVMiBjb25lcyBzaHVmbGxlIGRyaWxs",
  "Gemelos con Barra": "https://www.youtube.com/shorts/hWn1u6qwu6U?feature=share",
  "Gemelos con cajon unilateral": "https://www.youtube.com/shorts/uZABLPh95JU?feature=share",
  "Gemelos con step unilateral": "https://youtu.be/RGPSphSpAQY",
  "Gemelos en Step bilateral": "https://www.youtube.com/shorts/Sz5J4TkxoAw",
  "Gemelos posicion carrera": "https://www.youtube.com/shorts/1TS3P8j3aHA",
  "Halos": "https://youtu.be/wJcmanVh5EE",
  "Halos KB Arrodillado": "https://www.youtube.com/watch?v=A2jT86tgnII&pp=ygUWaGFsZiBrbmVlbGluZyBoYWxvcyBrYg%3D%3D",
  "Hip Adduction with band": "https://www.youtube.com/shorts/WCANvVnKQr8",
  "Hip Cars": "https://www.youtube.com/embed/aOItARpIaPk?rel=0",
  "Hip Cars Step": "https://www.youtube.com/embed/Xc5EJJBJaYg?rel=0",
  "Hip Flexion Band Lying": "https://www.youtube.com/shorts/Q87eb6svGfw",
  "Hip Thrust 1 pierna": "https://youtu.be/3KKVWOATE-Q",
  "Hip Thrust 1 pierna DB": "https://youtu.be/KW7yo5x7-HI",
  "Hip Thrust Barra": "https://youtu.be/5S8SApGU_Lk",
  "Hip Thrust explosivo 1p": "https://www.youtube.com/watch?v=7FFobXHbMbU&pp=ygUUZXhwbG9zaXZlIGhpcCB0aHJ1c3Q%3D",
  "Hip Thrust una pierna barra": "https://youtu.be/nEppV-EZzvA",
  "Hollow + Press": "https://www.youtube.com/shorts/sXq0-kIeoZo",
  "Hollow + Press 1brazo": "https://www.youtube.com/watch?v=D82M_YDEGJ8&pp=ygUVaG9sbG93IHByZXNzIGV4ZXJjaXNl",
  "Hollow Rock KB": "https://youtu.be/6VwU5YeonHY",
  "Hombro Rotacion Externa Banda": "https://www.youtube.com/shorts/4n_9LOjplOE",
  "Hop + bound lateral vallas": "https://www.youtube.com/shorts/Pg0VrYwa0SQ",
  "Hop lateral + salto al cajon 1p": "https://www.youtube.com/shorts/DhPOiZNMnzA",
  "Incline DB Triceps Kickback": "https://www.youtube.com/watch?v=kR9mqN6rxpQ",
  "Inside Crossover/ Shuffle/ inside Sprint": "https://player.vimeo.com/video/336827436?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Iso Catch Rodilla": "https://www.youtube.com/shorts/RmOnn8qDoKA?feature=share",
  "Iso Catch rodilla DB": "https://www.youtube.com/shorts/F_uRD2V4I6I?feature=share",
  "Iso Hold Bilateral Barra": "https://www.youtube.com/shorts/kEFQ--PPp8Y",
  "Iso Hold Hamstring": "https://www.youtube.com/watch?v=0P7GXkQr4T4&pp=ygUZaXNvIGhvbGQgaGFtc3RyaW5nIGdsdXRlcw%3D%3D",
  "Iso Hold Hamstring 1p": "https://www.youtube.com/shorts/Fd3sFl9Hw4Y?feature=share",
  "Iso Hold Tobillo Posicion Carrera": "https://www.youtube.com/shorts/SUkEnBHv25o",
  "Iso Hold Wall sit": "https://www.youtube.com/watch?v=UiBLj-YUD7o&pp=ygURaXNvIGhvbGQgd2FsbCBzaXQ%3D",
  "Iso Hold Wall sit 1p": "https://www.youtube.com/watch?v=7Tgb8wVzbcY&pp=ygUcaXNvIGhvbGQgd2FsbCBzaXQgc2luZ2xlIGxlZw%3D%3D",
  "Iso Hold db split squat": "https://www.youtube.com/shorts/QJDXBIQdV7Y",
  "Iso Hold gemelo 1p": "https://www.youtube.com/shorts/M8OkXQ_5W7g",
  "Iso Push Rodilla": "https://youtu.be/ITMHpD19ZqI",
  "Iso Push Split Squat": "https://www.youtube.com/watch?v=6EE4P0PiBFQ&pp=ygUUSXNvIFB1c2ggU3BsaXQgU3F1YXQ%3D",
  "Iso Push tobillo": "https://youtu.be/UadbXzrO3AU",
  "Iso catch cadera": "https://www.youtube.com/shorts/BuUCn8nua1o",
  "Iso catch tobillo": "https://youtube.com/shorts/4Xoj6zDoCMA?si=Dg8jGLqoItJFOjzP",
  "Iso hold Rodilla": "https://youtu.be/DAIjxDlSQbo",
  "Iso hold cadera": "https://youtu.be/EBZLQjam1sA",
  "Iso hold pared gemelos": "https://www.youtube.com/shorts/p1PFF8U6xq0?feature=share",
  "Iso hold tobillo 1p soleo": "https://youtube.com/shorts/XvlwQ_qgkxM?si=2fOiJQvPvOBNV9IY",
  "Iso push cadera": "https://youtu.be/h3wq8YZ7PNM",
  "Iso push lateral wall": "https://www.youtube.com/shorts/QCraQIGNsYw",
  "Iso switch cadera": "https://youtu.be/h1RZIyFcXHs",
  "Iso switch tobillo": "https://youtube.com/shorts/68myTQgY6Ok?si=rsSEgHSZfZe18Hcx",
  "Jimmy Jumps": "https://youtu.be/bfYjukaljNE",
  "Jumping Lungues": "https://www.youtube.com/watch?v=iJMsF7fzrOM&pp=ygUOanVtcGluZyBsdW5nZXM%3D",
  "KB Swing": "https://www.youtube.com/watch?v=1cVT3ee9mgU&pp=ygUIa2Igc3dpbmc%3D",
  "Kb Biceps Curl": "https://www.youtube.com/watch?v=6Vq_5DJKPcI&pp=ygUTYmljZXBzIGN1cmwgd2l0aCBrYg%3D%3D",
  "L Crunch": "https://youtu.be/2eCLS_biLqM",
  "Landmine Rotation": "https://youtu.be/mL6SKV4f99U",
  "Landmine zercher skater squat": "https://www.youtube.com/shorts/JVmLjwA-wg8",
  "Lanzamiento MB OH arrodillado": "https://youtu.be/3G_Fmprk5Ec",
  "Lanzamiento MB Supino Overhead": "https://youtu.be/2vKjPG1udvM",
  "Lanzamiento Slam arrodillado": "https://youtu.be/n1Cb1UOLjCM",
  "Lanzamiento Slam rotacional": "https://youtu.be/_Elj1sxF2T8",
  "Lanzamiento frontal arrodillado": "https://youtu.be/xDiPtcSuofk",
  "Lanzamiento frontal parado": "https://youtu.be/e-zHTwXA8mE",
  "Lanzamiento lateral": "https://youtu.be/Cd_yWuuKElI",
  "Lanzamiento rotacional": "https://youtu.be/_OSWDMmflNs",
  "Lanzamiento slam parado": "https://youtu.be/DMrxbUgoZTg",
  "Lanzamiento vertical acostado": "https://youtu.be/xARgMm1c2hs",
  "Lanzamiento vertical acostado reactivo": "https://youtu.be/wuC_WZCU3rc",
  "Maquina de Isquios": "https://www.youtube.com/watch?v=SbSNUXPRkc8&pp=ygUXaGFtc3RyaW5nIG1hY2hpbmUgY3VybCA%3D",
  "Marcha Granjero Bottom up": "https://www.youtube.com/watch?v=qTK5ak5bQ-8",
  "Med Ball Push Up": "https://www.youtube.com/watch?v=-cqo-oailwk&pp=ygURbWVkIGJhbGwgcHVzaCB1cHM%3D",
  "Mini Band Abduccion banda Split": "https://www.youtube.com/shorts/j1n2H2JNVuc",
  "Monkey row": "https://youtu.be/llm37Rk-1gE",
  "Mountain Climbers": "https://www.youtube.com/watch?v=kLh-uczlPLg&pp=ygURbW91bnRhaW4gY2xpbWJlcnPSBwkJogoBhyohjO8%3D",
  "Movilidad asisitida rodilla prono": "https://www.youtube.com/embed/oMROHfOKej0?rel=0",
  "Movilidad asistida con baston abd": "https://www.youtube.com/shorts/Aq9aMkEj8sM",
  "Movilidad asistida con baston extension": "https://www.youtube.com/shorts/5yaOFn8jWa0",
  "Movilidad asistida con baston flex": "https://www.youtube.com/shorts/tepSINDwXiM",
  "Movilidad asistida con baston supino flexion": "https://www.youtube.com/shorts/kwdlxucSKYY?feature=share",
  "Movilidad asistida en flexion con fitball": "https://www.youtube.com/watch?v=Fdwewh34EuQ&pp=ygUkc2hvdWxkZXIgYXNzaXN0ZWQgbW9iaWxpdHkgd2l0aCBiYWxs",
  "Movilidad asistida rot ext pegada cuerpo": "https://www.youtube.com/shorts/YvfIhAKPC4k",
  "Movilidad de hombro con fitball": "https://www.youtube.com/watch?v=Cxy7eOaCaDc&pp=ygUwc2hvdWxkZXIgYXNzaXN0ZWQgbW9iaWxpdHkgd2l0aCBiYWxsIGluIHRoZSB3YWxs",
  "Movilidad de rodilla asistida supino": "https://www.youtube.com/embed/OZK3TGelmMs?rel=0",
  "Movilidad de rodilla sentado": "https://www.youtube.com/embed/Ci_iEOLTLzI?rel=0",
  "Movilidad de tobillo dorsiflexion": "https://www.youtube.com/embed/_PKyAcTRLtg?rel=0",
  "Movilidad rodilla cuadrupedia": "https://www.youtube.com/embed/31XUjBOJAaI?rel=0",
  "Movilidad rodilla supino": "https://www.youtube.com/embed/FpEQekw8zrw?rel=0",
  "Movilidad tobillo dorsiflexion": "https://www.youtube.com/shorts/7jOwuwNk8OM?feature=share",
  "OCI Trap Bar Jump": "https://youtu.be/o4nw75xG29w",
  "Oci Split Squat Trap Bar": "https://youtu.be/u3NJUx3EfX8",
  "Palof Press Dinamico": "https://www.youtube.com/shorts/5Cx9dncLohs",
  "Palof Press con banda": "https://youtu.be/BvSB4tvgLGc",
  "Palof Press con rotacion": "https://youtu.be/x8MogJxW1-E",
  "Palof Press una pierna": "https://www.youtube.com/watch?v=lpAFBp4GIVI&pp=ygUXc2luZ2xlIGxlZyBwYWxsb2YgcHJlc3M%3D",
  "Palof press arrodillado": "https://youtu.be/0ZLzc5jvNIg",
  "Patada de Burro": "https://youtu.be/JPmbMOu4IYw",
  "Pendlay Row": "https://youtu.be/ezrZnmjZTR4",
  "Pendlay Row trap bar": "https://www.youtube.com/shorts/0SUXQfgtj-o",
  "Peso Muerto Rumano Barra": "https://youtu.be/bT5OOBgY4bc",
  "Peso Muerto Rumano Doble KB": "https://www.youtube.com/watch?v=Xa8hHIwOHe4&pp=ygUjcm9tYW5pYW4gZGVhZGxpZnQgZG91YmxlIGtldHRsZWJlbGw%3D",
  "Peso Muerto Rumano KB": "https://youtu.be/mVSgE9S0G4w",
  "Peso Muerto Rumano LD": "https://www.youtube.com/watch?v=jpQd4dNm6E4&pp=ygUacnVtYW5pYW4gZGVhZGxpZnQgbGFuZG1pbmU%3D",
  "Peso Muerto S-Stance KB": "https://youtu.be/RFuCfiMfJ1w",
  "Peso Muerto Trap Bar": "https://youtu.be/FYx76NSijfU",
  "Peso Muerto Trap Bar c/ banda": "https://www.youtube.com/watch?v=9XliRg3O56o&pp=ygUodHJhcCBiYXIgZGVhZGxpZnQgd2l0aCByZXNpc3RhbmNlIGJhbmRzIA%3D%3D",
  "Peso Muerto Trap Bar split stance": "https://www.youtube.com/shorts/vhSxd72Z040",
  "Peso Muerto una pierna": "https://youtu.be/p9REC-yBeBU",
  "Peso muerto Convencional": "https://youtu.be/yPqv3ejnZvc",
  "Peso muerto Convencional KB": "https://www.youtube.com/watch?v=4m288BpgfcQ",
  "Peso muerto Landmine": "https://youtu.be/WkmLb2JxtKA",
  "Peso muerto S-Stance barra": "https://youtu.be/UDKuhQqMIBs",
  "Peso muerto rumano Split Stance pared": "https://www.youtube.com/watch?v=ulv3Mdsjx3s",
  "Peso muerto trap bar split banda": "https://www.youtube.com/shorts/2Hcsmxgsbhw?feature=share",
  "Peso muerto una pierna KB": "https://youtu.be/-w3gokw_s7w",
  "Peso muerto una pierna LD": "https://youtu.be/7r2gUum_DoQ",
  "Peso muerto una pierna barra": "https://youtu.be/-StB7VaTWos",
  "Pike push ups": "https://youtu.be/iEn2EdmP4V4",
  "Pinguin March": "https://www.youtube.com/watch?v=wT86wAdsBr8&pp=ygUWcGVuZ3VpbiBtYXJjaCBleGVyY2lzZQ%3D%3D",
  "Piston + Prowler": "https://player.vimeo.com/video/397662662?byline=0&amp;amp;badge=0&amp;amp;portrait=0&amp;amp;title=0",
  "Plancha Psoas March": "https://youtu.be/9RVql3EcfUk",
  "Plancha Walk out": "https://www.youtube.com/watch?v=c-q0gvzw-U0",
  "Plancha alta con fitball": "https://youtu.be/u3fRI_CneBg",
  "Plancha alta paso KB": "https://youtu.be/uWn2uvYl-lY",
  "Plancha alta swiss ball": "https://www.youtube.com/shorts/kZS4GKnLaTA",
  "Plancha alta toque hombros": "https://youtu.be/8rgurWd-PB8",
  "Plancha con marcha": "https://youtu.be/Uw83y7v63W8",
  "Plancha frontal Abd Banda": "https://www.youtube.com/shorts/xEutwUArQsk",
  "Plancha frontal con banda": "https://youtu.be/ZyIFMV20a-w",
  "Plancha frontal con fitball": "https://youtu.be/NTjikXOIR3k",
  "Plancha lateral": "https://youtu.be/a4TdTXDNO1Y",
  "Plancha lateral Adduccion": "https://www.youtube.com/shorts/Nz13HOcmBuo",
  "Plancha lateral abd banda": "https://www.youtube.com/shorts/Gwlp_wL1wPo",
  "Plancha lateral con remo": "https://youtu.be/0iIR5wsTD3I",
  "Plancha lateral con rotacion": "https://youtu.be/RXlHKL_NEN8",
  "Plancha lateral corta": "https://youtu.be/wSXlpIr6dqQ",
  "Plancha lateral rodilla flex": "https://youtu.be/Zuc4Wie5n9E",
  "Plancha tocando hombros": "https://www.youtube.com/shorts/S7hSMR1rrw4",
  "Plancha toque de hombros": "https://www.youtube.com/shorts/ePIdW-pGUrA",
  "Plate Push up": "https://www.youtube.com/watch?v=G0hZD0DGeTA&pp=ygUOcGxhdGUgcHVzaCB1cHM%3D",
  "Pogo Jump single Leg disco": "https://www.youtube.com/shorts/zi7pvalOoXc",
  "Pogos + Sprint 5 mts": "https://player.vimeo.com/video/397230992?byline=0&badge=0&portrait=0&title=0",
  "Pogos Jump asistidos": "https://youtu.be/CaIAbKHbrTo",
  "Pogos jump": "https://youtu.be/wa1ClvLqSHo",
  "Pogos resistidos banda": "https://www.youtube.com/shorts/2WU8dKoaTTo",
  "Posicion de oso + elevacion cadera": "https://www.youtube.com/watch?v=XK_8DSVspMA&pp=ygUeYmVhciBwb3NpdGlvbiBoYW1zdHJpbmcgc3RyZWNo",
  "Posicion de oso estricto": "https://youtu.be/msgb84j1YKk",
  "Posicion de oso paso KB": "https://youtu.be/7UDhU7w881c",
  "Posicion oso tocando hombros": "https://youtu.be/YN3mZ56Z2w0",
  "Prensa 45 °": "https://www.youtube.com/watch?v=q4W4_VJbKW0&pp=ygUUbGVnIHByZXNzIDQ1IG1hY2hpbmU%3D",
  "Press Arnold Sentado DB": "https://www.youtube.com/watch?v=TsduLWuhlFM&pp=ygUdc2VhdGVkIGJhcmJlbGwgc2hvdWxkZXIgcHJlc3M%3D",
  "Press Banca 1 brazo": "https://youtu.be/6tbjm5FjhB0",
  "Press Banca Banda": "https://www.youtube.com/shorts/njknTOediAQ",
  "Press Banco Barra": "https://youtu.be/ejI1Nlsul9k",
  "Press Frances Barra": "https://www.youtube.com/shorts/nMu3bchaip4",
  "Press Frances DB": "https://youtu.be/t5qf9IkIG_8",
  "Press Frances KB 90/90": "https://youtu.be/yHtjazNWpIo",
  "Press Frances W": "https://youtu.be/1EiEeyfgi8U",
  "Press Landmine con banda": "https://www.youtube.com/shorts/A1GJsPFk4-A?feature=share",
  "Press Ld 1 brazo arrodillado": "https://www.youtube.com/watch?v=ORoOn93dnh4&pp=ygUcUHJlc3MgTGFuZG1pbmUgaGFsZiBrbmVlbGluZw%3D%3D",
  "Press Ld 1 brazo arrodillado c/banda": "https://youtu.be/_I6wztdY3Hs",
  "Press Ld Continuo Push press": "https://youtu.be/Is3oo6MnBSI",
  "Press Militar + Biceps martillo": "https://www.youtube.com/shorts/iNQiCzliH3s",
  "Press Militar Barra": "https://youtu.be/G2qpTG1Eh40",
  "Press Militar con KB": "https://www.youtube.com/watch?v=SoZN6itNB0w",
  "Press banca DB": "https://www.youtube.com/watch?v=ZaDlbm8E8Tg&pp=ygUVZHVtYmJlbGxzIGJlbmNoIHByZXNz0gcJCccJAYcqIYzv",
  "Press banca Inclinada Barra": "https://youtu.be/2jFFCy8JBU8",
  "Press banca Inclinada DB": "https://youtu.be/oZVCBM9f8Eo",
  "Press banca Inclinada DB alterno": "https://youtu.be/KwKL7ZfYD_0",
  "Press banca agarre cerrado": "https://www.youtube.com/watch?v=DzA2xZhDGeo&pp=ygUmY2xvc2UgZ3JpcCBiYXJiZWxsIGJlbmNoIHByZXNzIHRyaWNlcHM%3D",
  "Press banca alternado DB": "https://youtu.be/wOa4YyxyiKI",
  "Press frances sentado": "https://youtu.be/tpAWX6mmyOE",
  "Press landmine pliometrico": "https://www.youtube.com/shorts/iMJQGQKvtl8?feature=share",
  "Press militar 1 brazo": "https://youtu.be/gC79JHUadz4",
  "Press militar 1 brazo arrodillado": "https://youtu.be/4DUIY95jX6Y",
  "Press militar DB": "https://youtu.be/pQDrcNoDNVM",
  "Press militar DB sentado": "https://youtu.be/R-RTgOxrj88",
  "Prone A, T , Y": "https://www.youtube.com/watch?v=VkQ_wtU6foo&pp=ygUacHJvbmUgc2hvdWxkZXIgZXhjZXJjaXNlIFQ%3D",
  "Prowler Sled Bounds": "https://youtu.be/wDXVWkgVXJI",
  "Prowler Sled March": "https://youtu.be/Xft-VhdOj2o",
  "Puente 1p con pelota entre rod": "https://www.youtube.com/shorts/6YizMcEe0Vk?feature=share",
  "Puente Isquio Barra": "https://www.youtube.com/shorts/8Q-jDVlv8TU",
  "Puente gluteo": "https://youtu.be/wMEoGwkk650",
  "Puente gluteo 1 p  barra": "https://youtu.be/GNY0RKIvkH0",
  "Puente gluteo 1P LD": "https://www.youtube.com/watch?v=NhMZ2bpgaBc&pp=ygUgZ2x1dGUgYnJpZGdlIHNpbmdsZSBsZWcgbGFuZG1pbmU%3D",
  "Puente gluteo 1p": "https://youtu.be/tiZWu8faIkM",
  "Puente gluteo 1p DB": "https://youtu.be/1u5ZDhtYC8s",
  "Puente gluteo Db": "https://youtu.be/JpDDoINkrog",
  "Puente gluteo barra": "https://youtu.be/6EhYj5eSngY",
  "Puente gluteo walkout": "https://youtu.be/GcV2LB0qqnY",
  "Puente isquio": "https://www.youtube.com/watch?v=ZBeBubBYtgA&pp=ygUZZWxldmF0ZWQgaGFtc3RyaW5nIGJyaWRnZQ%3D%3D",
  "Puente isquio 1 p": "https://youtu.be/ZmV1K0JYdmo",
  "Puente isquio march": "https://youtu.be/Yqc8rKg_fz0",
  "Pull Down Banda": "https://youtu.be/X_E7iiSsklI",
  "Pull up": "https://youtu.be/jgFel4wZl3I",
  "Pull up Isometrico": "https://www.youtube.com/shorts/mJsnSauh9Jo",
  "Pull up asisitido banda": "https://youtu.be/TqvC3Drrxvg",
  "Push Up Feet on the ball": "https://www.youtube.com/watch?v=riL12EBUQEY&pp=ygURbWVkIGJhbGwgcHVzaCB1cHM%3D",
  "Push Ups": "https://www.youtube.com/shorts/NsAY0yImO8w?feature=share",
  "Push Ups 1 brazo asisitido": "https://youtu.be/3i0Bed4xhiA",
  "Push up elevado rack": "https://youtu.be/Ut7FxCTPYQc",
  "Push up explosivo": "https://youtu.be/QcAAKuEgYjw",
  "Push up explosivo asistid": "https://www.youtube.com/shorts/Oe7WHC2vu20?feature=share",
  "Push ups TRX": "https://youtu.be/u2RhR8WNah0",
  "Push ups diamante": "https://youtu.be/XtU2VQVuLYs",
  "Push ups rodillas": "https://youtu.be/Ahf4t9ky3d8",
  "Push ups triceps rack": "https://www.youtube.com/shorts/S3J8M8eOeBo",
  "Rack chin ups": "https://youtu.be/kNqjnUemH34",
  "Rack pull up": "https://www.youtube.com/shorts/M-Yu0Tukf14",
  "Remo 1 brazo": "https://youtu.be/ZRSGpBUVcNw",
  "Remo 1b 2 ptos elevacion": "https://youtu.be/A8UPDHCYQA0",
  "Remo 1b landmine": "https://youtu.be/XBb5AClr8L8",
  "Remo Invertido Barra": "https://youtu.be/0AsxBmXeOIo",
  "Remo Invertido explosivo": "https://www.youtube.com/shorts/4tqKMvue3SU?feature=share",
  "Remo Split Stance": "https://youtu.be/5wxJNcw3jqM",
  "Remo TRX 1 brazo": "https://www.youtube.com/shorts/W8iyN7FUKcU",
  "Remo Trx pies elevados": "https://www.youtube.com/watch?v=EFVV2DnOHsk&pp=ygUVdHJ4IHJvdyBmZWV0IGVsZXZhdGVk",
  "Remo al menton": "https://youtu.be/FMhKUd0BlB4",
  "Remo al menton DB": "https://youtu.be/fy-Ou88ruAk",
  "Remo al menton banda": "https://youtu.be/uCqMWZ-55FQ",
  "Remo con DB": "https://youtu.be/6gvmcqr226U",
  "Remo con DB + Banda": "https://www.youtube.com/watch?v=vTPQT70gWFA",
  "Remo con banda": "https://www.youtube.com/watch?v=JP2xq33lNF0&pp=ygULYmFuZGVkIHJvdyA%3D",
  "Remo con barra prono": "https://youtu.be/UNyeMXO481I",
  "Remo con barra supino": "https://youtu.be/mTQ_qg37MJk",
  "Remo con manubrio ld": "https://www.youtube.com/watch?v=_bFf2_7iPNQ&pp=ygUZcmVtbyBsYW5kbWluZSBjb24gYWdhcnJlIA%3D%3D",
  "Remo en Banco KB": "https://www.youtube.com/watch?v=HHWBe67rtdw&pp=ygUeYmVuY2ggcHVsbCByb3cgd2l0aCBrZXR0bGViZWxs",
  "Remo en Plancha": "https://youtu.be/rSc1pmDEhZg",
  "Remo en Polea Alta": "https://youtu.be/tF5H42Oi1nU",
  "Remo en banco": "https://youtu.be/GzslS3rTqds",
  "Remo en plancha 1b": "https://www.youtube.com/shorts/hsuJInvcWUg",
  "Remo explosivo trineo": "https://youtu.be/jbPxIkGw3UA",
  "Remo invertido con TRX": "https://youtu.be/IEky4NL3LLQ",
  "Remo trx 1 brazo": "https://www.youtube.com/shorts/W8iyN7FUKcU?feature=share",
  "Remo vertical banda": "https://www.youtube.com/shorts/tlvIiG76ue4?feature=share",
  "Remo vertical con banda 1b": "https://www.youtube.com/shorts/-OMEP-vD40s?feature=share",
  "Roll con fitball pies": "https://www.youtube.com/shorts/kZS4GKnLaTA",
  "Roll out Barbell": "https://youtu.be/3C1TRMJveXo",
  "Roll out Fitball": "https://youtu.be/zeSD85M2t6c",
  "Roll out TRX": "https://www.youtube.com/shorts/uMWklj-3wRw",
  "Rotational bound": "https://youtu.be/B93_JkiPQkA",
  "Russian Twist": "https://www.youtube.com/watch?v=59_aq7COfts&pp=ygUIa2IgdHdpc3Q%3D",
  "Salto 1p al cajon": "https://www.youtube.com/watch?v=L0zdoG31yXg&pp=ygUTc2luZ2xlIGxlZyBib3gganVtcA%3D%3D",
  "Salto 1p desde cajon": "https://www.youtube.com/watch?v=hnumclloQj8&pp=ygUWc2luZ2xlIGxlZyBzZWF0ZWQganVtcA%3D%3D",
  "Salto Reactivo con Barra": "https://www.youtube.com/watch?v=0Qt-yL4EY2g&pp=ygUTUmVhY3RpdmUganVtcCBzcXVhdA%3D%3D",
  "Salto Resistido": "https://youtu.be/Go5y7mODMyU",
  "Salto Vallas + cajon": "https://youtu.be/AL6CTDXaHZc",
  "Salto Vertical 1p + bound lateral": "https://www.youtube.com/shorts/TssEUfUSFrU",
  "Salto Vertical asistido 1p": "https://www.youtube.com/shorts/kVmRCSk6-8s",
  "Salto Vertical desde Cajon": "https://www.youtube.com/watch?v=OOG5peEdHyw&pp=ygUVc2VhdGVkIHZlcnRpY2FsIGp1bXAg",
  "Salto al cajon": "https://youtu.be/W5QzqIbEWvk",
  "Salto contramovimiento": "https://youtu.be/rSaR_Aq38SQ",
  "Salto vertical asisitido con banda": "https://youtu.be/K_rI3GQSRko",
  "Saltos Continuos Trap Bar": "https://www.youtube.com/watch?v=dwRPLD-_QHU",
  "Saltos Vallas": "https://youtu.be/pPnrwBKa3Mo",
  "Saltos al cajon Crossfitt": "https://www.youtube.com/shorts/7wtrTiQ8HWA",
  "Saltos laterales": "https://youtu.be/iBa4Auv_5nU",
  "Saltos vallas mediales 1p": "https://www.youtube.com/shorts/QLeNCrYMdIs",
  "Seated Lateral Jump": "https://youtu.be/_Bvxdc1vOaY",
  "Seated broad jump": "https://youtu.be/XQRNXImn1tI",
  "Seated broad jump 1p": "https://www.youtube.com/shorts/Dd2uIrS5NyY",
  "Sentadilla 1p excentrica": "https://www.youtube.com/shorts/Rnv0_Jyphfs",
  "Sentadilla Bulgara Barra": "https://youtu.be/vLo49m8GUo4",
  "Sentadilla Bulgara KB": "https://youtu.be/r3jzvjt-0l8",
  "Sentadilla Bulgara Peso Corporal": "https://www.youtube.com/watch?v=GBAjckgUo_4&pp=ygUgYm9keXdlaWdodCBidWxnYXJpYW4gc3BsaXQgc3F1YXQ%3D",
  "Sentadilla Goblet": "https://www.youtube.com/watch?v=PUIsSIzvbZs&pp=ygUUc2VudGFkaWxsYSBnb2JsZXQga2I%3D",
  "Sentadilla Inercial": "https://www.youtube.com/shorts/v1Oq_O22O1s?feature=share",
  "Sentadilla Pistol Cajon": "https://youtu.be/3HoFgXEICS8",
  "Sentadilla Pistol KB": "https://www.youtube.com/watch?v=vI4bR9R7aiY&pp=ygUhYm94IHBpc3RvbCBzcXVhdHMgd2l0aCBrZXR0bGViZWxs",
  "Sentadilla Pistol Trx": "https://youtu.be/_l9MEstzm0g",
  "Sentadilla Resistencia Acomodada": "https://www.youtube.com/shorts/anQKJlNFa3Y",
  "Sentadilla Skater Trx": "https://youtu.be/YyBeT4WWBk4",
  "Sentadilla Split Barra": "https://youtu.be/ZIUZyNDoJfE",
  "Sentadilla Split KB": "https://youtu.be/zWDaU3KIKQ4",
  "Sentadilla Split Landmine": "https://youtu.be/rD7QCqe4g0k",
  "Sentadilla Split con Trap Bar": "https://youtu.be/bfqAEssKvsg",
  "Sentadilla Zumo Cajon": "https://www.youtube.com/watch?v=tF0OTRWoZAk&pp=ygUaYm94IGVsZXZhdGVkIHp1bW8gc3F1YXQga2I%3D",
  "Sentadilla Zumo LD": "https://www.youtube.com/watch?v=YprfO6I_UQA",
  "Sentadilla bulgara oci": "https://youtu.be/YWvrM2dues4",
  "Sentadilla cajon Resistencia Acom": "https://www.youtube.com/watch?v=1DEXxzqw9YI&pp=ygUhYmFyYmVsbCBib3ggc3F1YXQgZXhwbG9zaXZlIGJhbmRz",
  "Sentadilla con barra": "https://youtu.be/Rvy12jFLBFo?si=5C9ferFVG8vRgM8r",
  "Sentadilla con cajon": "https://youtu.be/7iw2gLZKZ0w",
  "Sentadilla con fitball": "https://youtube.com/shorts/oO0s9D86dAQ?si=x1OCIWxBHTAwaH4o",
  "Sentadilla con salto DB": "https://www.youtube.com/shorts/l0H7Qd1CYSo?feature=share",
  "Sentadilla con salto barra": "https://youtu.be/-G-fojVezkc",
  "Sentadilla con salto barra cajon": "https://www.youtube.com/shorts/LhcJGRNWoxY?feature=share",
  "Sentadilla por delante": "https://youtu.be/HHxNbhP16UE",
  "Sentadilla skater": "https://youtu.be/lDk35dv02hM",
  "Sentadilla zumo Kb": "https://www.youtube.com/watch?v=WepILpVDm4Y&pp=ygUNc3VtbyBzcXVhdCBrYg%3D%3D",
  "Sentadilla zumo con deficit": "https://www.youtube.com/watch?v=9tis3FKZvIo&pp=ygUNc3VtbyBzcXVhdCBrYg%3D%3D",
  "Shuffle + Crossover + Sprint": "https://player.vimeo.com/video/336821119?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Shuffle + Sprint + Crossover": "https://player.vimeo.com/video/336820996?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Shuffle + Sprint + Shuffle": "https://player.vimeo.com/video/336368625?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Shuffle + Sprint estrella": "https://player.vimeo.com/video/336823155?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Shuffle + freno": "https://player.vimeo.com/video/431125134?byline=0&amp;amp;badge=0&amp;amp;portrait=0&amp;amp;title=0",
  "Shuffle + freno 1p": "https://player.vimeo.com/video/431125098?byline=0&amp;amp;badge=0&amp;amp;portrait=0&amp;amp;title=0",
  "Shuffle estrella 5 conos": "https://player.vimeo.com/video/336823155?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Side hop to lateral bound": "https://youtu.be/5maGq-w-4AI",
  "Skater con med ball": "https://youtu.be/IKCYooxLToo",
  "Skater hop extensivos": "https://youtu.be/CaN4zfIPyXU",
  "Skater hop intensivos": "https://youtu.be/gS4F_YrwZVs",
  "Skipping en el lugar": "https://www.youtube.com/shorts/UyZgB7ig11A",
  "Sled Push Press": "https://www.youtube.com/shorts/EgiQRkVWRq8",
  "Soleo Calf Rises": "https://www.youtube.com/watch?v=CdeIHN4fMYE&pp=ygURc29sZXVzIGNhbGYgcmlzZXM%3D",
  "Soleo elevacion 1p": "https://youtu.be/6snp9ll2cgQ",
  "Spider Curl de biceps": "https://youtu.be/9Dd8iiEUs_Q",
  "Split Jump": "https://www.youtube.com/watch?v=tnkSwD0XmpA&pp=ygUhY291bnRlcm1vdmVtZW50IHNwbGl0IHNxdWF0ICBqdW1w",
  "Split Jump Barra": "https://www.youtube.com/shorts/9eA19lR4pAM",
  "Split Jump DB": "https://www.youtube.com/shorts/l3zpYh46GBg",
  "Split Squat soleo": "https://www.youtube.com/shorts/iqkCrlM3uD0",
  "Split squat iso hold gemelo": "https://youtu.be/T9e18_KE1MI",
  "Sprint + Backpedal + Sprint": "https://player.vimeo.com/video/336819821?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Sprint + Backpedal + Suffle + Sprint": "https://player.vimeo.com/video/336382111?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Sprint + Cross over + shuffle": "https://player.vimeo.com/video/336820154?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Sprint + Crossover + Crossover + Sprint": "https://player.vimeo.com/video/336383312?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Sprint + Shuffle + Shuffle + Sprint": "https://player.vimeo.com/video/336380769?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Sprint + Shuffle + sprint": "https://player.vimeo.com/video/336819674?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Sprint + Sprint + Sprint": "https://player.vimeo.com/video/336819390?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Sprint + crossover + Sprint": "https://player.vimeo.com/video/336820012?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Sprint Estrella": "https://player.vimeo.com/video/336825156?byline=0&amp;badge=0&amp;portrait=0&amp;title=0",
  "Sprinter Pogos": "https://player.vimeo.com/video/397773121?byline=0&badge=0&portrait=0&title=0",
  "Squat Jump": "https://www.youtube.com/watch?v=BRfxI2Es2lE&pp=ygULc3F1YXQganVtcCA%3D",
  "Squat wall ball": "https://www.youtube.com/shorts/sXsFcANoj-g",
  "Step Down bajo": "https://www.youtube.com/shorts/C06KfKS3CPs",
  "Step down": "https://youtu.be/NkBk9iRwmTA",
  "Subida al Cajon Barra": "https://youtu.be/eRORoA6n_QQ",
  "Subida al cajon ( gluteo )": "https://www.youtube.com/shorts/Ey2H3-zmzSk",
  "Subida al cajon DB": "https://youtu.be/37tVohr7LcE",
  "Superman": "https://www.youtube.com/shorts/pvbURmMVjkw",
  "Superman Alternado": "https://www.youtube.com/shorts/RZ1Kf9_L_nI",
  "Superman Isometrico": "https://youtu.be/v4nNlF3WDs0",
  "Trap Bar Jump": "https://youtu.be/XSa0HIJxhnQ",
  "Trap Bar Jump cmj": "https://youtu.be/pqJx_8P6_os",
  "Trap bar split jump": "https://youtu.be/mMAB6ffUalQ",
  "Triceps Extension TRX": "https://www.youtube.com/shorts/LquRBkSmOKQ?feature=share",
  "Triceps Rack Press": "https://www.youtube.com/watch?v=1JQPavZMZCI&pp=ygUScmFjayB0cmljZXBzIHByZXNz",
  "Triceps con banda": "https://youtu.be/HXia-KuaBu4",
  "Triceps polea": "https://youtu.be/sTaIlf8WGjg",
  "Triceps polea 1 brazo": "https://www.youtube.com/shorts/w5a5sErWIEw",
  "Triceps press elbow plank": "https://youtu.be/-HNQWGTf0zw",
  "Trx face pull": "https://youtu.be/gRkBe4WMpwE",
  "Vallas + cajon 1p": "https://www.youtube.com/watch?v=CnWUbIjt57I&pp=ygUYaHVyZGxlIGp1bXAgdG8gYm94IDEgbGVn",
  "Vuelos Frontales": "https://youtu.be/xagEKj2yDc8",
  "Vuelos Posteriores": "https://youtu.be/hf7jnF45N_I",
  "Vuelos Posteriores Sentado": "https://www.youtube.com/watch?v=YQWZ1kosZr8",
  "Vuelos frontal con Disco": "https://www.youtube.com/watch?v=v7tac1hXOfU&pp=ygUScGxhdGUgZnJvbnQgcmFpc2Ug",
  "Vuelos frontales con laterales": "https://www.youtube.com/watch?v=6vdhFbacXms&pp=ygUWZGIgbGF0ZXJhbCBmcm9udCByYWlzZQ%3D%3D",
  "Vuelos laterales": "https://youtu.be/XPPfnSEATJA",
  "Vuelos laterales 1 brazo": "https://www.youtube.com/shorts/WckCeLkzPUI",
  "Wall Drill Banda Knee Drive": "https://player.vimeo.com/video/351974405?byline=0&badge=0&portrait=0&title=0",
  "Wall drill  Switch ( estricto)": "https://player.vimeo.com/video/341092997?byline=0&badge=0&portrait=0&title=0",
  "Wall drill Double Switch": "https://player.vimeo.com/video/395047573?byline=0&badge=0&portrait=0&title=0",
  "Windmill Arrodillado": "https://www.youtube.com/shorts/P9bXdf5hTXE",
  "bicho muerto con palof press": "https://youtu.be/x4oGIJ4SxdM",
};

function getVideoUrl(ejercicio) {
  return VIDEO_LINKS[ejercicio] ||
    "https://www.youtube.com/results?search_query=" + encodeURIComponent(ejercicio);
}

// ── BANCO DATA ────────────────────────────────────────────────────────────────
const CATS = Object.keys(BANCO);
const BLOQUES_DEFAULT = ["A1","A2","A3","B1","B2","B3","C1","C2","D1","D2","Aux","Aux"];
const CAT_SHORT = {
  "Rodilla Dom. Empujes":"RDE","Cadera Dom. Tracción":"CDT",
  "Cadera Dom. Empujes":"CDE","Rodilla Dom. Tracción":"RDT",
  "Isométricos MMII":"ISO","Empujes MMSS":"EMS","Tracciones MMSS":"TMS",
  "Pliometría MMII":"PLI","Otros Auxiliares":"AUX","Zona Media":"ZM",
  "Pliometría MMSS":"PMS","Warm Up":"WUP",
  "Campo - General":"CAM","Campo - 2 conos drills":"C2C",
  "Campo - 3 conos desaceleracion triangulo":"C3T","Campo - 3 conos drills":"C3C",
  "Campo - 4 conos drills":"C4C","Campo - 5 conos drills":"C5C","Campo - 6 conos drills":"C6C"
};
const GRUPOS = [
  ["Cuádriceps","RDE"],["Isquiotibiales","RDT"],["Glúteos","CDE"],
  ["Cadera Trac.","CDT"],["Isométricos","ISO"],["Empujes MMSS","EMS"],
  ["Tracciones MMSS","TMS"],["Pliometría MMII","PLI"],["Pliometría MMSS","PMS"],
  ["Zona Media","ZM"],["Auxiliares","AUX"]
];

// ── ESTADO ────────────────────────────────────────────────────────────────────
let pacienteActual = null;
let rutinaActual = null;
let editandoPacId = null;
let currentSes = 1;
const sesState = {1:[], 2:[], 3:[]};
let chartInstance = null;

// ── NAVEGACIÓN ────────────────────────────────────────────────────────────────
function navTo(pageId, navEl) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
  document.querySelectorAll('.topbar nav a').forEach(a => a.classList.remove('active'));
  if (navEl) navEl.classList.add('active');
  window.scrollTo(0, 0);
}

function switchTab(tabId, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById(tabId).classList.add('active');
  btn.classList.add('active');
  if (tabId === 'tab-cargas') cargarSelectEjercicios();
}

// ── TOAST ─────────────────────────────────────────────────────────────────────
function toast(msg, dur=2500) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), dur);
}

// ── MODALES ───────────────────────────────────────────────────────────────────
function abrirModal(id) { document.getElementById(id).classList.add('open'); }
function cerrarModal(id) { document.getElementById(id).classList.remove('open'); }
document.querySelectorAll('.modal-overlay').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
});

// ── PACIENTES ─────────────────────────────────────────────────────────────────
async function cargarPacientes() {
  const res = await fetch('/api/pacientes');
  const pacs = await res.json();
  renderPacientes(pacs);
  document.getElementById('buscar-pac').oninput = e => {
    const q = e.target.value.toLowerCase();
    renderPacientes(pacs.filter(p => p.nombre.toLowerCase().includes(q)));
  };
}

function renderPacientes(pacs) {
  const el = document.getElementById('lista-pacientes');
  if (!pacs.length) {
    el.innerHTML = `<div class="empty" style="grid-column:1/-1"><div class="empty-icon">👤</div><p>No hay pacientes todavía</p><button class="btn btn-primary" onclick="abrirModalPac()">＋ Agregar primero</button></div>`;
    return;
  }
  el.innerHTML = pacs.map(p => `
    <div class="pac-card" onclick="abrirFicha(${p.id})">
      <div class="pac-avatar">${p.nombre.charAt(0).toUpperCase()}</div>
      <div class="pac-name">${p.nombre}</div>
      <div class="pac-meta">
        ${p.edad ? `<span>🎂 ${p.edad} años</span>` : ''}
        ${p.ultima_rutina ? `<span>📅 ${formatFecha(p.ultima_rutina)}</span>` : '<span>Sin rutinas aún</span>'}
      </div>
      ${p.objetivo ? `<div><span class="pac-badge">${p.objetivo.substring(0,30)}${p.objetivo.length>30?'...':''}</span></div>` : ''}
      ${p.total_rutinas ? `<div style="font-size:11px;color:var(--muted)">${p.total_rutinas} rutina${p.total_rutinas>1?'s':''} guardada${p.total_rutinas>1?'s':''}</div>` : ''}
    </div>
  `).join('');
}

function abrirModalPac() {
  editandoPacId = null;
  document.getElementById('modal-pac-title').textContent = 'Nuevo paciente';
  ['mp-nombre','mp-edad','mp-obj','mp-les','mp-notas'].forEach(id => document.getElementById(id).value = '');
  abrirModal('modal-pac');
  setTimeout(() => document.getElementById('mp-nombre').focus(), 100);
}

async function guardarPaciente() {
  const nombre = document.getElementById('mp-nombre').value.trim();
  if (!nombre) { toast('⚠️ El nombre es obligatorio'); return; }
  const data = {
    nombre,
    edad: document.getElementById('mp-edad').value || null,
    objetivo: document.getElementById('mp-obj').value,
    lesiones: document.getElementById('mp-les').value,
    notas: document.getElementById('mp-notas').value
  };
  if (editandoPacId) {
    await fetch(`/api/pacientes/${editandoPacId}`, { method:'PUT', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) });
    toast('✅ Paciente actualizado');
    pacienteActual = { ...pacienteActual, ...data };
    renderFicha();
  } else {
    const res = await fetch('/api/pacientes', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data) });
    const { id } = await res.json();
    toast('✅ Paciente creado');
    cerrarModal('modal-pac');
    cargarPacientes();
    abrirFicha(id);
    return;
  }
  cerrarModal('modal-pac');
  cargarPacientes();
}

async function abrirFicha(id) {
  const res = await fetch(`/api/pacientes/${id}`);
  pacienteActual = await res.json();
  navTo('page-ficha', null);
  renderFicha();
  cargarRutinas();
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-rutinas').classList.add('active');
  document.querySelectorAll('.tab-btn')[0].classList.add('active');
}

function renderFicha() {
  const p = pacienteActual;
  document.getElementById('ficha-avatar').textContent = p.nombre.charAt(0).toUpperCase();
  document.getElementById('ficha-nombre').textContent = p.nombre;
  const meta = [p.edad ? `${p.edad} años` : null].filter(Boolean).join(' · ');
  document.getElementById('ficha-meta').textContent = meta || 'Sin datos adicionales';
  const tags = document.getElementById('ficha-tags');
  tags.innerHTML = '';
  if (p.objetivo) tags.innerHTML += `<span class="tag tag-obj">🎯 ${p.objetivo}</span>`;
  if (p.lesiones) tags.innerHTML += `<span class="tag tag-les">⚠️ ${p.lesiones}</span>`;
}

function editarPaciente() {
  editandoPacId = pacienteActual.id;
  document.getElementById('modal-pac-title').textContent = 'Editar paciente';
  document.getElementById('mp-nombre').value = pacienteActual.nombre || '';
  document.getElementById('mp-edad').value = pacienteActual.edad || '';
  document.getElementById('mp-obj').value = pacienteActual.objetivo || '';
  document.getElementById('mp-les').value = pacienteActual.lesiones || '';
  document.getElementById('mp-notas').value = pacienteActual.notas || '';
  abrirModal('modal-pac');
}

async function eliminarPaciente() {
  if (!confirm(`¿Eliminar a ${pacienteActual.nombre} y todas sus rutinas?`)) return;
  await fetch(`/api/pacientes/${pacienteActual.id}`, { method:'DELETE' });
  toast('🗑 Paciente eliminado');
  navTo('page-pacientes', document.querySelector('.topbar nav a'));
  cargarPacientes();
}

// ── RUTINAS ───────────────────────────────────────────────────────────────────
async function cargarRutinas() {
  const res = await fetch(`/api/pacientes/${pacienteActual.id}/rutinas`);
  const rutinas = await res.json();
  const el = document.getElementById('lista-rutinas');
  if (!rutinas.length) {
    el.innerHTML = `<div class="empty"><div class="empty-icon">📋</div><p>Este paciente no tiene rutinas todavía</p><button class="btn btn-primary" onclick="nuevaRutina()">＋ Crear primera rutina</button></div>`;
    return;
  }
  el.innerHTML = rutinas.map(r => `
    <div class="rutina-item">
      <div class="ri-icon">📋</div>
      <div class="ri-info" onclick="abrirRutina(${r.id})" style="cursor:pointer;flex:1">
        <div class="ri-name">${r.nombre}</div>
        <div class="ri-meta">📅 ${formatFecha(r.fecha)}</div>
      </div>
      <div class="ri-actions">
        <button class="btn btn-sm" onclick="abrirRutina(${r.id})">✏️ Editar</button>
        <button class="btn btn-sm" onclick="descargarPDFById(${r.id},'${r.nombre}')">📄 PDF</button>
        <button class="btn btn-sm btn-danger" onclick="eliminarRutina(${r.id})">🗑</button>
      </div>
    </div>
  `).join('');
}

function nuevaRutina() {
  rutinaActual = null;
  sesState[1] = []; sesState[2] = []; sesState[3] = [];
  initSesiones();
  currentSes = 1;
  document.getElementById('rut-nombre').value = '';
  document.getElementById('rut-fecha').value = hoy();
  navTo('page-rutina', null);
  renderSesion();
  actualizarVolumen();
  document.querySelectorAll('.stab').forEach((b,i) => b.classList.toggle('active', i===0));
}

async function abrirRutina(id) {
  const res = await fetch(`/api/rutinas/${id}`);
  const r = await res.json();
  rutinaActual = r;
  // sesiones puede ser array [d1,d2,d3] o objeto {1:d1, 2:d2, 3:d3}
  [1,2,3].forEach(s => {
    const datos = Array.isArray(r.sesiones) ? r.sesiones[s-1] : r.sesiones[s];
    sesState[s] = datos ? datos.map(row => ({...row})) : defaultFilas();
  });
  currentSes = 1;
  document.getElementById('rut-nombre').value = r.nombre;
  document.getElementById('rut-fecha').value = r.fecha;
  navTo('page-rutina', null);
  renderSesion();
  actualizarVolumen();
  document.querySelectorAll('.stab').forEach((b,i) => b.classList.toggle('active', i===0));
}

async function guardarRutina() {
  const nombre = document.getElementById('rut-nombre').value.trim();
  const fecha = document.getElementById('rut-fecha').value;
  if (!nombre) { toast('⚠️ Poné un nombre a la rutina'); return; }
  if (!fecha)  { toast('⚠️ Seleccioná una fecha'); return; }
  guardarSesActual();
  const dias = { 1: sesState[1], 2: sesState[2], 3: sesState[3] };
  if (rutinaActual) {
    await fetch(`/api/rutinas/${rutinaActual.id}`, {
      method:'PUT', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ nombre, fecha, dias })
    });
    rutinaActual = { ...rutinaActual, nombre, fecha, dias };
    toast('✅ Rutina actualizada');
  } else {
    const res = await fetch(`/api/pacientes/${pacienteActual.id}/rutinas`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ nombre, fecha, dias })
    });
    const { id } = await res.json();
    rutinaActual = { id, nombre, fecha, dias };
    toast('✅ Rutina guardada');
  }
}

async function eliminarRutina(id) {
  if (!confirm('¿Eliminar esta rutina?')) return;
  await fetch(`/api/rutinas/${id}`, { method:'DELETE' });
  toast('🗑 Rutina eliminada');
  cargarRutinas();
}

function volverFicha() {
  navTo('page-ficha', null);
  cargarRutinas();
}

// ── ARMADOR ───────────────────────────────────────────────────────────────────
const COLS_SES_COLOR = ['','#2E75B6','#375623','#843C0C'];

function defaultFilas() {
  return BLOQUES_DEFAULT.map(b => ({ blq:b, cat:'', ej:'', ser:'', r1:'', r2:'', r3:'', r4:'', kg1:'', kg2:'', kg3:'', kg4:'', obs:'' }));
}

function initSesiones() {
  [1,2,3].forEach(s => { if (!sesState[s].length) sesState[s] = defaultFilas(); });
}

function switchSes(s) {
  guardarSesActual();
  currentSes = s;
  document.querySelectorAll('.stab').forEach((b,i) => b.classList.toggle('active', i===s-1));
  renderSesion();
}

function guardarSesActual() {
  document.querySelectorAll('#rut-tbody tr').forEach((tr, i) => {
    if (!sesState[currentSes][i]) return;
    const r = sesState[currentSes][i];
    r.blq = v(tr,'.inp-blq'); r.met = v(tr,'.inp-met');
    r.cat = v(tr,'.sel-cat'); r.ej  = v(tr,'.sel-ej');
    r.ser = v(tr,'.inp-ser'); r.r1  = v(tr,'.inp-r1');
    r.r2  = v(tr,'.inp-r2'); r.r3  = v(tr,'.inp-r3');
    r.r4  = v(tr,'.inp-r4');
    r.kg1 = v(tr,'.inp-kg1'); r.kg2 = v(tr,'.inp-kg2');
    r.kg3 = v(tr,'.inp-kg3'); r.kg4 = v(tr,'.inp-kg4');
    r.obs = v(tr,'.inp-obs');
  });
}

function v(tr, sel) { return tr.querySelector(sel)?.value || ''; }

function renderSesion() {
  const color = COLS_SES_COLOR[currentSes];
  document.getElementById('rut-tbody').innerHTML =
    sesState[currentSes].map((r, i) => buildFila(r, i, color)).join('');
  actualizarVolumen();
}

function buildFila(r, i, color) {
  const catOpts = CATS.map(c => `<option value="${c}"${r.cat===c?' selected':''}>${c}</option>`).join('');
  // Si cat esta vacio pero ej tiene valor, mostrar ejercicio igual
  let ejOpts = r.cat ? BANCO[r.cat].map(e => `<option value="${e}"${r.ej===e?' selected':''}>${e}</option>`).join('') : '';
  if (!r.cat && r.ej) ejOpts = `<option value="${r.ej}" selected>${r.ej}</option>`;
  const catAbrev = r.cat ? (CAT_SHORT[r.cat] || r.cat) : '—';
  return `<tr>
    <td class="td-blq"><input class="inp-blq" value="${r.blq}" style="text-align:center;font-weight:700;font-size:10px;color:${color}"/></td>
    <td class="td-cat" title="${r.cat}"><select class="sel-cat" onchange="onCatChange(this,${i})" style="background:#eaf4ea;font-size:9px"><option value="">${catAbrev||'— Cat —'}</option>${catOpts}</select></td>
    <td class="td-vid" style="text-align:center;width:28px"><button class="btn-yt" onclick="openYT(${i})" ${r.ej?'':'disabled'}>▶</button></td>
    <td class="td-ej"><select class="sel-ej" style="background:#fffde7;width:100%"><option value="">— Ejercicio —</option>${ejOpts}</select></td>
    <td><input class="inp-ser" value="${r.ser}" placeholder="" style="text-align:center" oninput="guardarSesActual();actualizarVolumen()"/></td>
    <td><input class="inp-r1"  value="${r.r1}"  placeholder="" style="text-align:center"/></td>
    <td><input class="inp-r2"  value="${r.r2}"  placeholder="" style="text-align:center"/></td>
    <td><input class="inp-r3"  value="${r.r3}"  placeholder="" style="text-align:center"/></td>
    <td><input class="inp-r4"  value="${r.r4||''}" placeholder="" style="text-align:center"/></td>
    <td class="td-kg"><input class="inp-kg1" value="${r.kg1}" placeholder="" style="background:#eaf4ea;text-align:center"/></td>
    <td class="td-kg"><input class="inp-kg2" value="${r.kg2}" placeholder="" style="background:#eaf4ea;text-align:center"/></td>
    <td class="td-kg"><input class="inp-kg3" value="${r.kg3||''}" placeholder="" style="background:#eaf4ea;text-align:center"/></td>
    <td class="td-kg"><input class="inp-kg4" value="${r.kg4||''}" placeholder="" style="background:#eaf4ea;text-align:center"/></td>
    <td><input class="inp-obs" value="${r.obs}" placeholder="..."/></td>
    <td><button onclick="eliminarFila(${i})" style="background:none;border:none;cursor:pointer;color:#ccc;font-size:13px">✕</button></td>
  </tr>`;
}

function onCatChange(sel, i) {
  guardarSesActual();
  sesState[currentSes][i].cat = sel.value;
  sesState[currentSes][i].ej = '';
  const ejSel = sel.closest('tr').querySelector('.sel-ej');
  ejSel.innerHTML = `<option value="">— Ejercicio —</option>${
    sel.value ? BANCO[sel.value].map(e=>`<option value="${e}">${e}</option>`).join('') : ''
  }`;
  actualizarVolumen();
}

function openYT(i) {
  guardarSesActual();
  const ej = sesState[currentSes][i]?.ej;
  if (!ej) return;
  window.open(getVideoUrl(ej), '_blank');
}

function agregarFila() {
  guardarSesActual();
  sesState[currentSes].push({ blq:'', met:'', cat:'', ej:'', ser:'', r1:'', r2:'', r3:'', kg1:'', kg2:'', obs:'' });
  renderSesion();
}

function eliminarFila(i) {
  guardarSesActual();
  sesState[currentSes].splice(i, 1);
  if (!sesState[currentSes].length) sesState[currentSes] = defaultFilas();
  renderSesion();
}

function limpiarSes() {
  if (!confirm(`¿Limpiar día ${currentSes}?`)) return;
  sesState[currentSes] = defaultFilas();
  renderSesion();
}

function actualizarVolumen() {
  guardarSesActual();
  const counts = {};
  [1,2,3].forEach(s => {
    sesState[s].forEach(r => {
      const short = CAT_SHORT[r.cat];
      if (!short || !r.ser) return;
      counts[short] = (counts[short]||0) + (parseInt(r.ser)||0);
    });
  });
  const grid = document.getElementById('vol-grid');
  const activos = GRUPOS.filter(([,c]) => counts[c] > 0);
  grid.innerHTML = activos.length
    ? activos.map(([g,c]) => `<div class="vol-card"><div class="vg">${g}</div><div class="vn">${counts[c]}</div><div class="vl">series</div></div>`).join('')
    : '<p style="color:var(--muted);font-size:12px">Completá series y categorías para ver el resumen.</p>';
}

// ── GENERAR PDF ───────────────────────────────────────────────────────────────
function generarPDFActual() {
  guardarSesActual();
  const nombre = document.getElementById('rut-nombre').value || 'Rutina';
  const fecha  = document.getElementById('rut-fecha').value || hoy();
  const dias = { 1: sesState[1], 2: sesState[2], 3: sesState[3] };
  const pac = pacienteActual || { nombre: 'Paciente', edad: null, objetivo: '', lesiones: '' };
  generarPDF(pac, nombre, fecha, dias);
}

async function descargarPDFById(id, nombre) {
  const res = await fetch(`/api/rutinas/${id}`);
  const r = await res.json();
  // Normalizar sesiones a objeto {1,2,3}
  let ses = r.sesiones;
  if (Array.isArray(ses)) {
    ses = { 1: ses[0]||[], 2: ses[1]||[], 3: ses[2]||[] };
  }
  generarPDF(pacienteActual, r.nombre, r.fecha, ses);
}

const LOGO_KH = 'data:image/png;base64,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';
function generarPDF(paciente, nombreRutina, fecha, dias) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation:'portrait', unit:'mm', format:'a4' });
  const W = 210, H = 297, ML = 11, MR = 11;
  const CW = W - ML - MR;

  // ── Paleta ──
  const OLIVE    = [138,140,82];    // olivo de marca
  const OLIVE_DK = [95,97,52];      // olivo oscuro (textos de acento)
  const DARK     = [58,58,48];      // barras de día (charcoal-olivo)
  const INK      = [42,42,36];      // texto principal
  const MUTED    = [140,135,122];   // texto secundario
  const CREAM    = [236,232,214];   // texto claro sobre oscuro
  const LINE     = [228,223,206];   // bordes suaves
  const ROWALT   = [250,249,243];   // fila alterna muy suave
  const WHITE    = [255,255,255];

  // fondo blanco
  doc.setFillColor(...WHITE); doc.rect(0,0,W,H,'F');

  function up(s){ return String(s==null?'':s).toUpperCase(); }
  function fechaCompacta(s){
    if(!s) return '—';
    const d=new Date(s.includes('T')?s:s+'T12:00:00');
    const M=['ENE','FEB','MAR','ABR','MAY','JUN','JUL','AGO','SEP','OCT','NOV','DIC'];
    return d.getDate()+' '+M[d.getMonth()]+' '+d.getFullYear();
  }

  // ════════ ENCABEZADO (solo página 1) ════════
  // Logo wordmark a la izquierda
  const LW = 46, LH = LW/2.008;
  try { doc.addImage(LOGO_KH, 'PNG', ML, 12, LW, LH); } catch(e){}

  // Derecha: eyebrow + nombre paciente + profesional
  doc.setFont('helvetica','normal'); doc.setFontSize(7.5);
  doc.setTextColor(...OLIVE);
  doc.text('P L A N   D E   E N T R E N A M I E N T O', W-MR, 15, {align:'right'});
  doc.setFont('helvetica','bold'); doc.setFontSize(21);
  doc.setTextColor(...INK);
  doc.text(up(paciente.nombre||'Paciente'), W-MR, 24, {align:'right'});
  doc.setFont('helvetica','normal'); doc.setFontSize(8.5);
  doc.setTextColor(...MUTED);
  doc.text('Lic. Julián Gaffet · M.P. 1321', W-MR, 29.5, {align:'right'});

  // ════════ BARRA DE DATOS ════════
  let y = 38;
  const chipH = 12, gap = 4;
  // PERÍODO — chip olivo lleno
  const w1 = 30;
  doc.setFillColor(...OLIVE); doc.roundedRect(ML, y, w1, chipH, 2, 2, 'F');
  doc.setFont('helvetica','normal'); doc.setFontSize(6.3); doc.setTextColor(...CREAM);
  doc.text('P E R Í O D O', ML+4, y+4.3);
  doc.setFont('helvetica','bold'); doc.setFontSize(11); doc.setTextColor(...WHITE);
  doc.text(up(nombreRutina||'—'), ML+4, y+9.3);
  // FECHA — chip bordeado
  const w2 = 42, x2 = ML+w1+gap;
  doc.setDrawColor(...LINE); doc.setLineWidth(0.4);
  doc.roundedRect(x2, y, w2, chipH, 2, 2, 'S');
  doc.setFont('helvetica','normal'); doc.setFontSize(6.3); doc.setTextColor(...OLIVE);
  doc.text('F E C H A', x2+4, y+4.3);
  doc.setFont('helvetica','bold'); doc.setFontSize(11); doc.setTextColor(...INK);
  doc.text(fechaCompacta(fecha), x2+4, y+9.3);
  // OBJETIVO — chip bordeado
  const w3 = 34, x3 = x2+w2+gap;
  doc.roundedRect(x3, y, w3, chipH, 2, 2, 'S');
  doc.setFont('helvetica','normal'); doc.setFontSize(6.3); doc.setTextColor(...OLIVE);
  doc.text('O B J E T I V O', x3+4, y+4.3);
  doc.setFont('helvetica','bold'); doc.setFontSize(11); doc.setTextColor(...INK);
  doc.text(up(paciente.objetivo||'—'), x3+4, y+9.3);
  // LESIONES — resto, con acento olivo a la izquierda
  const x4 = x3+w3+gap+3, xEnd = W-MR;
  if (paciente.lesiones && paciente.lesiones.trim()) {
    doc.setFillColor(...OLIVE); doc.rect(x4, y, 1.4, chipH, 'F');
    doc.setFont('helvetica','normal'); doc.setFontSize(6.3); doc.setTextColor(...OLIVE);
    doc.text('L E S I O N E S', x4+4, y+4.3);
    doc.setFont('helvetica','normal'); doc.setFontSize(8); doc.setTextColor(...MUTED);
    const les = doc.splitTextToSize(paciente.lesiones.trim(), xEnd-(x4+4));
    doc.text(les.slice(0,2), x4+4, y+8.3);
  }

  y += chipH + 7;

  // ════════ COLUMNAS ════════
  const cols = [
    {k:'blq', label:'BLQ',    w:11, align:'c'},
    {k:'ej',  label:'EJERCICIO', w:56, align:'l'},
    {k:'ser', label:'SER.',   w:10, align:'c'},
    {k:'r1',  label:'R1',     w:9,  align:'c'},
    {k:'r2',  label:'R2',     w:9,  align:'c'},
    {k:'r3',  label:'R3',     w:9,  align:'c'},
    {k:'r4',  label:'R4',     w:9,  align:'c'},
    {k:'kg1', label:'KG S1',  w:12, align:'kg'},
    {k:'kg2', label:'KG S2',  w:12, align:'kg'},
    {k:'kg3', label:'KG S3',  w:12, align:'kg'},
    {k:'kg4', label:'KG S4',  w:12, align:'kg'},
    {k:'obs', label:'OBS.',   w:CW-(11+56+10+9*4+12*4), align:'l'},
  ];
  function colX(i){ let x=ML; for(let j=0;j<i;j++) x+=cols[j].w; return x; }

  const dayHeaderH = 7, colHeadH = 5, rowH = 6.1, gapDia = 3;

  function pintarPie(pageNum, totalPages) {
    // línea + nota
    doc.setDrawColor(...OLIVE); doc.setLineWidth(0.4);
    doc.line(ML, H-16, W-MR, H-16);
    doc.setFont('helvetica','italic'); doc.setFontSize(7); doc.setTextColor(...OLIVE);
    doc.text('Los ejercicios son enlaces: tocalos para ver el video de técnica en YouTube.', ML, H-12);
    doc.setFont('helvetica','normal'); doc.setTextColor(...MUTED);
    doc.text(pageNum + '/' + totalPages, W-MR, H-12, {align:'right'});
    // barra oscura full-bleed
    doc.setFillColor(...DARK); doc.rect(0, H-9, W, 9, 'F');
    doc.setFont('helvetica','bold'); doc.setFontSize(8); doc.setTextColor(...CREAM);
    doc.text('KINE HOUSE', ML, H-3.4);
    doc.setFont('helvetica','normal'); doc.setFontSize(7.5); doc.setTextColor(210,206,188);
    doc.text('@kinehouse__', W*0.34, H-3.4, {align:'center'});
    doc.text('reservas-kinehouse.up.railway.app', W*0.60, H-3.4, {align:'center'});
    doc.text('Cmte. Piedrabuena 820 · Salta', W-MR, H-3.4, {align:'right'});
  }

  function headerColumnas(yy) {
    doc.setFont('helvetica','bold'); doc.setFontSize(6.3); doc.setTextColor(...OLIVE);
    cols.forEach((c,i)=>{
      const x=colX(i);
      if (c.align==='l') doc.text(c.label, x+(c.k==='blq'?0:2), yy+3.7);
      else doc.text(c.label, x+c.w/2, yy+3.7, {align:'center'});
    });
  }

  function dibujarDia(si, filas, yy) {
    // barra del día
    doc.setFillColor(...DARK); doc.roundedRect(ML, yy, CW, dayHeaderH, 1.8, 1.8, 'F');
    doc.setFillColor(...OLIVE); doc.rect(ML+4, yy+2.6, 4, 2.3, 'F'); // dash olivo
    doc.setFont('helvetica','bold'); doc.setFontSize(9.5); doc.setTextColor(...CREAM);
    doc.text('D Í A  ' + si, ML+11, yy+5.2);
    doc.setFont('helvetica','normal'); doc.setFontSize(6.6); doc.setTextColor(170,172,120);
    doc.text(filas.length + ' EJERCICIOS · TOCÁ EL EJERCICIO PARA VER EL VIDEO', W-MR-3, yy+5.0, {align:'right'});
    yy += dayHeaderH + 1.5;
    headerColumnas(yy);
    yy += colHeadH;

    filas.forEach((r, ri) => {
      if (ri % 2 === 1) { doc.setFillColor(...ROWALT); doc.rect(ML, yy, CW, rowH, 'F'); }
      // BLQ chip
      const bx = colX(0);
      if (r.blq) {
        doc.setDrawColor(...OLIVE); doc.setLineWidth(0.35);
        doc.roundedRect(bx+1, yy+1.3, 8.5, rowH-2.6, 1.3, 1.3, 'S');
        doc.setFont('helvetica','bold'); doc.setFontSize(6.6); doc.setTextColor(...OLIVE_DK);
        doc.text(r.blq, bx+1+4.25, yy+rowH/2+1.3, {align:'center'});
      }
      // EJERCICIO + link
      const ex = colX(1);
      const ej = r.ej || '';
      doc.setFont('helvetica','normal'); doc.setFontSize(8.2); doc.setTextColor(...INK);
      let label = ej;
      const maxw = cols[1].w - 7;
      while (doc.getTextWidth(label) > maxw && label.length>4) label = label.slice(0,-1);
      if (label !== ej) label += '…';
      const url = getVideoUrl(ej);
      const ty = yy+rowH/2+1.4;
      doc.text(label, ex+2, ty);
      const lw = doc.getTextWidth(label);
      if (url) {
        doc.setFillColor(...OLIVE);
        const tx = ex+2+lw+2.2;
        doc.triangle(tx, ty-1.7, tx, ty+0.5, tx+1.9, ty-0.6, 'F');
        doc.link(ex+1.5, yy+1, lw+6, rowH-2, { url });
      }
      // SER + R1..R4
      doc.setFont('helvetica','normal'); doc.setFontSize(8); doc.setTextColor(...INK);
      [['ser',2],['r1',3],['r2',4],['r3',5],['r4',6]].forEach(([k,ci])=>{
        const v = r[k]; if (v==null||v==='') return;
        doc.text(String(v), colX(ci)+cols[ci].w/2, yy+rowH/2+1.4, {align:'center'});
      });
      // KG S1..S4 casilleros vacíos
      [7,8,9,10].forEach(ci=>{
        const x=colX(ci);
        doc.setDrawColor(...LINE); doc.setLineWidth(0.3);
        doc.roundedRect(x+1.5, yy+1.3, cols[ci].w-3, rowH-2.6, 1, 1, 'S');
      });
      // OBS
      const ob = r.obs || '';
      if (ob) {
        doc.setFont('helvetica','italic'); doc.setFontSize(6.8); doc.setTextColor(...MUTED);
        let o = ob; const ow = cols[11].w-3;
        while (doc.getTextWidth(o) > ow && o.length>3) o=o.slice(0,-1);
        doc.text(o, colX(11)+2, yy+rowH/2+1.3);
      }
      // separador
      doc.setDrawColor(...LINE); doc.setLineWidth(0.15);
      doc.line(ML, yy+rowH, ML+CW, yy+rowH);
      yy += rowH;
    });
    return yy + gapDia;
  }

  // ── Armar lista de días con contenido ──
  const diasList = [];
  [1,2,3].forEach(si=>{
    const filas = (dias[si]||[]).filter(r=> r.ej && r.ej.trim());
    if (filas.length) diasList.push({si, filas});
  });

  // Paginación simple
  const BOTTOM = H - 18;
  let page = 1;
  diasList.forEach((d, idx)=>{
    const alto = dayHeaderH + 1.5 + colHeadH + d.filas.length*rowH + gapDia;
    if (y + alto > BOTTOM && y > 58) {
      doc.addPage(); page++;
      doc.setFillColor(...WHITE); doc.rect(0,0,W,H,'F');
      // mini-encabezado en páginas siguientes
      try { doc.addImage(LOGO_KH, 'PNG', ML, 10, 34, 34/2.008); } catch(e){}
      doc.setFont('helvetica','bold'); doc.setFontSize(12); doc.setTextColor(...INK);
      doc.text(up(paciente.nombre||''), W-MR, 18, {align:'right'});
      y = 30;
    }
    y = dibujarDia(d.si, d.filas, y);
  });
  const totalPages = doc.getNumberOfPages();
  for (let i=1;i<=totalPages;i++){ doc.setPage(i); pintarPie(i, totalPages); }

  doc.save('rutina_' + (paciente.nombre||'paciente').replace(/ /g,'_') + '_' + (nombreRutina||'').replace(/ /g,'_') + '.pdf');
  if (typeof toast==='function') toast('PDF descargado');
}

// ── EVOLUCIÓN DE CARGAS ───────────────────────────────────────────────────────
async function cargarSelectEjercicios() {
  const sel = document.getElementById('carga-ej');
  const actual = sel.value;
  sel.innerHTML = '<option value="">— Elegí ejercicio —</option>';

  const res = await fetch(`/api/pacientes/${pacienteActual.id}/ejercicios-con-cargas`);
  const conCargas = await res.json();

  if (conCargas.length) {
    const grp = document.createElement('optgroup');
    grp.label = '📊 Con historial';
    conCargas.forEach(e => { const o=document.createElement('option'); o.value=e; o.textContent=e; grp.appendChild(o); });
    sel.appendChild(grp);
  }

  CATS.forEach(cat => {
    const grp = document.createElement('optgroup');
    grp.label = cat;
    BANCO[cat].forEach(e => {
      if (conCargas.includes(e)) return;
      const o=document.createElement('option'); o.value=e; o.textContent=e; grp.appendChild(o);
    });
    sel.appendChild(grp);
  });

  if (actual) { sel.value = actual; cargarHistorialCarga(); }
  document.getElementById('carga-fecha').value = hoy();
}

async function cargarHistorialCarga() {
  const ej = document.getElementById('carga-ej').value;
  document.getElementById('carga-ej-label').textContent = ej || 'seleccioná un ejercicio';
  if (!ej) { renderChartVacio(); document.getElementById('carga-hist').innerHTML=''; return; }
  const res = await fetch(`/api/pacientes/${pacienteActual.id}/cargas?ejercicio=${encodeURIComponent(ej)}`);
  const cargas = await res.json();
  renderChart(cargas);
  renderHistorial(cargas);
}

function renderChart(cargas) {
  const ctx = document.getElementById('chart-cargas').getContext('2d');
  if (chartInstance) { chartInstance.destroy(); chartInstance = null; }
  if (!cargas.length) { renderChartVacio(); return; }
  chartInstance = new Chart(ctx, {
    type:'line',
    data:{
      labels: cargas.map(c=>formatFechaCorta(c.fecha)),
      datasets:[{ label:'Kg', data:cargas.map(c=>c.kg),
        borderColor:'#2E75B6', backgroundColor:'rgba(46,117,182,.1)',
        pointBackgroundColor:'#2E75B6', pointRadius:5, tension:.3, fill:true }]
    },
    options:{ responsive:true, maintainAspectRatio:false,
      plugins:{legend:{display:false}},
      scales:{ x:{grid:{color:'#f0f0f0'},ticks:{font:{size:11}}},
               y:{grid:{color:'#f0f0f0'},ticks:{font:{size:11}},beginAtZero:false} } }
  });
}

function renderChartVacio() {
  const ctx = document.getElementById('chart-cargas').getContext('2d');
  if (chartInstance) { chartInstance.destroy(); chartInstance = null; }
  ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height);
}

function renderHistorial(cargas) {
  const el = document.getElementById('carga-hist');
  if (!cargas.length) { el.innerHTML='<p style="color:var(--muted);font-size:12px;padding:10px 0">Sin registros todavía.</p>'; return; }
  el.innerHTML = [...cargas].reverse().map(c=>`
    <div class="carga-row">
      <span class="cr-fecha">${formatFechaCorta(c.fecha)}</span>
      <span class="cr-kg">${c.kg?c.kg+'kg':'—'}</span>
      <span class="cr-extra">${[c.reps?c.reps+' reps':'',c.rir?'RIR '+c.rir:'',c.notas].filter(Boolean).join(' · ')||''}</span>
      <span class="cr-del" onclick="eliminarCarga(${c.id})" title="Eliminar">✕</span>
    </div>`).join('');
}

async function guardarCarga() {
  const ej = document.getElementById('carga-ej').value;
  const fecha = document.getElementById('carga-fecha').value;
  const kg = document.getElementById('carga-kg').value;
  if (!ej)    { toast('⚠️ Seleccioná un ejercicio'); return; }
  if (!fecha) { toast('⚠️ Seleccioná una fecha'); return; }
  await fetch(`/api/pacientes/${pacienteActual.id}/cargas`, {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ ejercicio:ej, fecha, kg:kg||null,
      reps: document.getElementById('carga-reps').value,
      rir:  document.getElementById('carga-rir').value })
  });
  document.getElementById('carga-kg').value='';
  document.getElementById('carga-reps').value='';
  document.getElementById('carga-rir').value='';
  toast('✅ Carga registrada');
  cargarHistorialCarga();
  cargarSelectEjercicios();
}

async function eliminarCarga(id) {
  if (!confirm('¿Eliminar este registro?')) return;
  await fetch(`/api/cargas/${id}`, { method:'DELETE' });
  toast('🗑 Registro eliminado');
  cargarHistorialCarga();
}

// ── UTILS ─────────────────────────────────────────────────────────────────────
function hoy() { return new Date().toISOString().split('T')[0]; }

function formatFecha(str) {
  if (!str) return '—';
  const d = new Date(str.includes('T') ? str : str+'T12:00:00');
  return d.toLocaleDateString('es-AR', { day:'2-digit', month:'short', year:'numeric' });
}
function formatFechaCorta(str) {
  if (!str) return '—';
  const d = new Date(str.includes('T') ? str : str+'T12:00:00');
  return d.toLocaleDateString('es-AR', { day:'2-digit', month:'short' });
}

// ── INIT ──────────────────────────────────────────────────────────────────────
cargarPacientes();
document.addEventListener('keydown', e => {
  if (e.key==='Escape') document.querySelectorAll('.modal-overlay.open').forEach(m=>m.classList.remove('open'));
});
