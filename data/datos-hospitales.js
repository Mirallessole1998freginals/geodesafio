const HOSPITALES = [
{ "name": "Clínica Arcángel San Miguel - Pamplona", "municipio": "Pamplona/Iruña", "provincia": "Navarra", "lat": 42.81952379517, "lon": -1.62127441742172
},
{ "name": "Hospital García Orcoyen", "municipio": "Estella-Lizarra", "provincia": "Navarra", "lat": 42.680375664724, "lon": -2.03928313113857
},
{ "name": "Clínica Psiquiátrica Padre Menni", "municipio": "Pamplona/Iruña", "provincia": "Navarra", "lat": 42.8252782847539, "lon": -1.6544586627906
},
{ "name": "Hospital San Juan de Dios", "municipio": "Pamplona/Iruña", "provincia": "Navarra", "lat": 42.8161537821283, "lon": -1.62374840022494
},
{ "name": "Hospital Universitario de Navarra", "municipio": "Pamplona/Iruña", "provincia": "Navarra", "lat": 42.8044277375233, "lon": -1.6660192462208
},
{ "name": "Centro San Francisco Javier", "municipio": "Pamplona/Iruña", "provincia": "Navarra", "lat": 42.8315027688224, "lon": -1.62840164291595
},
{ "name": "Clínica Universidad de Navarra", "municipio": "Pamplona/Iruña", "provincia": "Navarra", "lat": 42.808665, "lon": -1.6656712599999
},
{ "name": "Clinica Santa Teresa", "municipio": "Ourense", "provincia": "Ourense", "lat": 42.3441040854926, "lon": -7.86430640120597
},
{ "name": "Centro Medico El Carmen", "municipio": "Ourense", "provincia": "Ourense", "lat": 42.3415916611172, "lon": -7.86116193949448
},
{ "name": "Hospital Publico de Valdeorras", "municipio": "Barco de Valdeorras, O", "provincia": "Ourense", "lat": 42.4169542975359, "lon": -6.99096995031454
},
{ "name": "Hospital Reina Sofía", "municipio": "Tudela", "provincia": "Navarra", "lat": 42.0491803982428, "lon": -1.61507899644971
},
{ "name": "Complexo Hospitalario Universitario de Ourense", "municipio": "Ourense", "provincia": "Ourense", "lat": 42.3270107077443, "lon": -7.85883781779097
},
{ "name": "Hospital Rey D. Jaime", "municipio": "Castelló de la Plana", "provincia": "Castellón", "lat": 39.9973167243927, "lon": -0.036072795458438
},
{ "name": "Instituto de Traumatología de Unión de Mutuas (Matepss Nº 267)", "municipio": "Castelló de la Plana", "provincia": "Castellón", "lat": 39.9930310258237, "lon": -0.027492934791269
},
{ "name": "Consorcio Hospitalario Provincial de Castellón", "municipio": "Castelló de la Plana", "provincia": "Castellón", "lat": 39.9850037144761, "lon": -0.044955956998478
},
{ "name": "Hospital Comarcal de Vinaros", "municipio": "Vinaròs", "provincia": "Castellón", "lat": 40.4668778798276, "lon": 0.45478437781918
},
{ "name": "Hospital La Magdalena", "municipio": "Castelló de la Plana", "provincia": "Castellón", "lat": 39.9969272951631, "lon": -0.062313158291374
},
{ "name": "Hospital General Universitario de Castellón", "municipio": "Castelló de la Plana", "provincia": "Castellón", "lat": 39.9976662981518, "lon": -0.038473448547734
},
{ "name": "Hospital Quironsalud Ciudad Real", "municipio": "Ciudad Real", "provincia": "Ciudad Real", "lat": 38.9800855217843, "lon": -3.93883350874256
},
{ "name": "Hospital General La Mancha Centro", "municipio": "Alcázar de San Juan", "provincia": "Ciudad Real", "lat": 39.3911664723874, "lon": -3.21950457787506
},
{ "name": "Hospital General Universitario  de Ciudad Real", "municipio": "Ciudad Real", "provincia": "Ciudad Real", "lat": 38.9703488727137, "lon": -3.92903970229855
},
{ "name": "Hospital Virgen de Altagracia", "municipio": "Manzanares", "provincia": "Ciudad Real", "lat": 38.9988846858444, "lon": -3.36277243802351
},
{ "name": "Hospital Universitario de La Plana", "municipio": "Vila-real", "provincia": "Castellón", "lat": 39.9263805000001, "lon": -0.094934249999881
},
{ "name": "Servicios Sanitarios y Asistenciales", "municipio": "Ciudad Real", "provincia": "Ciudad Real", "lat": 38.990653516051, "lon": -3.93256049357956
},
{ "name": "Hospital Santa Bárbara", "municipio": "Puertollano", "provincia": "Ciudad Real", "lat": 38.7049775267994, "lon": -4.10333192949452
},
{ "name": "Hospital General de Tomelloso", "municipio": "Tomelloso", "provincia": "Ciudad Real", "lat": 39.1720456673627, "lon": -3.01016887460855
},
{ "name": "Hospital Publico Virxe Da Xunqueira", "municipio": "Cee", "provincia": "A Coruña", "lat": 42.9536253769115, "lon": -9.19098400112512
},
{ "name": "Hospital General de Valdepeñas", "municipio": "Valdepeñas", "provincia": "Ciudad Real", "lat": 38.7675435964932, "lon": -3.38949875877347
},
{ "name": "Hospital Infanta  Margarita", "municipio": "Cabra", "provincia": "Córdoba", "lat": 37.4712424269261, "lon": -4.42507526815456
},
{ "name": "Hospital San Juan de Dios de Córdoba", "municipio": "Córdoba", "provincia": "Córdoba", "lat": 37.9085924074384, "lon": -4.79331456327549
},
{ "name": "Hospital Materno - Infantil del H.U. Reina Sofía", "municipio": "Córdoba", "provincia": "Córdoba", "lat": 37.8700838511689, "lon": -4.79151476111286
},
{ "name": "Hospital Cruz Roja de Córdoba", "municipio": "Córdoba", "provincia": "Córdoba", "lat": 37.881894815382, "lon": -4.78473533415348
},
{ "name": "Hospital Quironsalud Córdoba", "municipio": "Córdoba", "provincia": "Córdoba", "lat": 37.8788947337154, "lon": -4.78888749599753
},
{ "name": "Hospital Provincial", "municipio": "Córdoba", "provincia": "Córdoba", "lat": 37.8700838511689, "lon": -4.79151476111286
},
{ "name": "Hospital Universitario Reina Sofía", "municipio": "Córdoba", "provincia": "Córdoba", "lat": 37.8700838511689, "lon": -4.79151476111286
},
{ "name": "Hospital Centro de Andalucía", "municipio": "Lucena", "provincia": "Córdoba", "lat": 37.3885223192974, "lon": -4.50950576654247
},
{ "name": "Hospital Los Morales", "municipio": "Córdoba", "provincia": "Córdoba", "lat": 37.9273254190974, "lon": -4.80663886560563
},
{ "name": "Hospital Palma del Río", "municipio": "Córdoba", "provincia": "Córdoba", "lat": 37.8898800693924, "lon": -4.76446997778299
},
{ "name": "Hospital Valle de Los Pedroches", "municipio": "Pozoblanco", "provincia": "Córdoba", "lat": 38.3829030921062, "lon": -4.84940832909194
},
{ "name": "Hm Modelo-Belén", "municipio": "Coruña, A", "provincia": "A Coruña", "lat": 43.366537277829, "lon": -8.41850260283331
},
{ "name": "Hospital de Alta Resolución  de Puente Genil", "municipio": "Puente Genil", "provincia": "Córdoba", "lat": 37.41477, "lon": -4.74869877699996
},
{ "name": "Centro Oncoloxico de Galicia", "municipio": "Coruña, A", "provincia": "A Coruña", "lat": 43.3361000848612, "lon": -8.38944497942839
},
{ "name": "Hospital de Alta Resolución Valle del Guadiato", "municipio": "Peñarroya-Pueblonuevo", "provincia": "Córdoba", "lat": 38.306075, "lon": -5.25414407099993
},
{ "name": "Hospital de Montilla", "municipio": "Montilla", "provincia": "Córdoba", "lat": 37.573645, "lon": -4.64094975299986
},
{ "name": "Complexo Hospitalario Universitario A Coruña", "municipio": "Coruña, A", "provincia": "A Coruña", "lat": 43.3447871182214, "lon": -8.38625541410312
},
{ "name": "Hospital San Rafael", "municipio": "Coruña, A", "provincia": "A Coruña", "lat": 43.346981701482, "lon": -8.387399366561
},
{ "name": "Hospital Ribera Juan Cardona", "municipio": "Ferrol", "provincia": "A Coruña", "lat": 43.4809974182495, "lon": -8.20124250300239
},
{ "name": "Complexo Hospitalario Universitario de Ferrol", "municipio": "Ferrol", "provincia": "A Coruña", "lat": 43.5102415830069, "lon": -8.21819406499628
},
{ "name": "Hospital Publico Da Barbanza", "municipio": "Ribeira", "provincia": "A Coruña", "lat": 42.6152740120002, "lon": -8.990875
},
{ "name": "Hospital Quironsalud A Coruña", "municipio": "Coruña, A", "provincia": "A Coruña", "lat": 43.3290769436582, "lon": -8.40207149999998
},
{ "name": "Hospital Hm Rosaleda-Hm La Esperanza", "municipio": "Santiago de Compostela", "provincia": "A Coruña", "lat": 42.8719018251487, "lon": -8.54676501941839
},
{ "name": "Complexo Hospitalario Universitario de Santiago", "municipio": "Santiago de Compostela", "provincia": "A Coruña", "lat": 42.86875912033, "lon": -8.56194964390636
},
{ "name": "Hospital Virgen de La Luz", "municipio": "Cuenca", "provincia": "Cuenca", "lat": 40.0759433957817, "lon": -2.1470664240868
},
{ "name": "Hestia La Robleda", "municipio": "Pino, O", "provincia": "A Coruña", "lat": 42.9281753648596, "lon": -8.39595710603311
},
{ "name": "Hospital Recoletas Cuenca, S.L.U.", "municipio": "Cuenca", "provincia": "Cuenca", "lat": 40.073715, "lon": -2.14987050000002
},
{ "name": "Hospital de Campdevanol", "municipio": "Campdevànol", "provincia": "Girona", "lat": 42.2224211507299, "lon": 2.16659673203884
},
{ "name": "Hospital de Sant Jaume", "municipio": "Blanes", "provincia": "Girona", "lat": 41.6756562423105, "lon": 2.78717565803004
},
{ "name": "Hospital Comarcal de Blanes", "municipio": "Blanes", "provincia": "Girona", "lat": 41.6879522237003, "lon": 2.80190136816896
},
{ "name": "Clinica Santa Creu", "municipio": "Figueres", "provincia": "Girona", "lat": 42.2621136566739, "lon": 2.96169554593467
},
{ "name": "Clinica Salus Infirmorum", "municipio": "Banyoles", "provincia": "Girona", "lat": 42.1151319117377, "lon": 2.76140845169965
},
{ "name": "Hospital de Figueres", "municipio": "Figueres", "provincia": "Girona", "lat": 42.2682624858185, "lon": 2.9556233581842
},
{ "name": "Centre Sociosanitari Bernat Jaume", "municipio": "Figueres", "provincia": "Girona", "lat": 42.2682624858185, "lon": 2.9556233581842
},
{ "name": "Residencia Geriátrica Maria Gay", "municipio": "Girona", "provincia": "Girona", "lat": 41.9829499592014, "lon": 2.82640743588786
},
{ "name": "Hospital Sociosanitari Mutuam Girona", "municipio": "Girona", "provincia": "Girona", "lat": 42.0260407230077, "lon": 2.82816546364484
},
{ "name": "Clinica Quirúrgica Onyar", "municipio": "Girona", "provincia": "Girona", "lat": 41.9763432886492, "lon": 2.82508503344116
},
{ "name": "Clinica Girona", "municipio": "Girona", "provincia": "Girona", "lat": 41.9631206225403, "lon": 2.81155983123688
},
{ "name": "Institut Catalá D'Oncologia Girona - Hospital Josep Trueta", "municipio": "Girona", "provincia": "Girona", "lat": 41.9895669479326, "lon": 2.82122045916293
},
{ "name": "Hospital Universitari de Girona Dr. Josep Trueta", "municipio": "Girona", "provincia": "Girona", "lat": 41.9895669479326, "lon": 2.82122045916293
},
{ "name": "Hospital D'Olot I Comarcal de La Garrotxa", "municipio": "Olot", "provincia": "Girona", "lat": 42.1885116692252, "lon": 2.47278911138307
},
{ "name": "Residencia de Gent Gran Puig D'En Roca", "municipio": "Girona", "provincia": "Girona", "lat": 41.9954290208035, "lon": 2.81322058728159
},
{ "name": "Clinica Bofill", "municipio": "Girona", "provincia": "Girona", "lat": 41.9796533402679, "lon": 2.82071516166559
},
{ "name": "Hospital Sociosanitari de Lloret de Mar", "municipio": "Lloret de Mar", "provincia": "Girona", "lat": 41.7022692178835, "lon": 2.85046637056809
},
{ "name": "Hospital de Palamós", "municipio": "Palamós", "provincia": "Girona", "lat": 41.8527661013042, "lon": 3.13102389800343
},
{ "name": "Centre Palamós Gent Gran", "municipio": "Palamós", "provincia": "Girona", "lat": 41.8532941573663, "lon": 3.1231206972127
},
{ "name": "Hospital de Cerdanya / Hospital de Cerdagne", "municipio": "Puigcerdà", "provincia": "Girona", "lat": 42.439968073776, "lon": 1.9294996261238
},
{ "name": "Hospital Psiquiatric", "municipio": "Salt", "provincia": "Girona", "lat": 41.9723603246772, "lon": 2.79758211515082
},
{ "name": "Centre Sociosanitari Parc Hospitalari Martí I Julia", "municipio": "Salt", "provincia": "Girona", "lat": 41.9723603246772, "lon": 2.79758211515082
},
{ "name": "Centre Sociosanitari de Puigcerda", "municipio": "Puigcerdà", "provincia": "Girona", "lat": 42.4387185964403, "lon": 1.94137862277523
},
{ "name": "Hospital Santa Caterina-Ias", "municipio": "Salt", "provincia": "Girona", "lat": 41.973300001, "lon": 2.78114727800005
},
{ "name": "Hospital de La Inmaculada Concepción", "municipio": "Granada", "provincia": "Granada", "lat": 37.1637439406197, "lon": -3.60791945435381
},
{ "name": "Hospital de Baza", "municipio": "Baza", "provincia": "Granada", "lat": 37.4938126846189, "lon": -2.763111789768
},
{ "name": "Hospital San Rafael", "municipio": "Granada", "provincia": "Granada", "lat": 37.181043, "lon": -3.6027135
},
{ "name": "Hospital Vithas Granada", "municipio": "Granada", "provincia": "Granada", "lat": 37.1642589161547, "lon": -3.57261002692422
},
{ "name": "Hospital Universitario Clínico San Cecilio", "municipio": "Granada", "provincia": "Granada", "lat": 37.1477059719532, "lon": -3.60563168918998
},
{ "name": "Hospital Doctor Oloriz", "municipio": "Granada", "provincia": "Granada", "lat": 37.188896553148, "lon": -3.6067513102891
},
{ "name": "Hospital  de Neurotraumatología y Rehabilitación del H.U. Virgen de Las Nieves", "municipio": "Granada", "provincia": "Granada", "lat": 37.1939034430112, "lon": -3.60842230422702
},
{ "name": "Hospital Universitario Virgen de Las Nieves", "municipio": "Granada", "provincia": "Granada", "lat": 37.1880527427145, "lon": -3.61085525214958
},
{ "name": "Hospital Materno-Infantil del H.U. Virgen de Las Nieves", "municipio": "Granada", "provincia": "Granada", "lat": 37.1880527427145, "lon": -3.61085525214958
},
{ "name": "Hospital de Alta Resolución de  Guadix", "municipio": "Guadix", "provincia": "Granada", "lat": 37.308662276837, "lon": -3.14623706601697
},
{ "name": "Hospital de Alta Resolución de Loja", "municipio": "Loja", "provincia": "Granada", "lat": 37.1710753667327, "lon": -4.15334592108877
},
{ "name": "Clínica Doctor Sanz Vázquez", "municipio": "Guadalajara", "provincia": "Guadalajara", "lat": 40.6300846799874, "lon": -3.16574004662704
},
{ "name": "Clínica La Antigua", "municipio": "Guadalajara", "provincia": "Guadalajara", "lat": 40.62951, "lon": -3.176523
},
{ "name": "Hospital Santa Ana", "municipio": "Motril", "provincia": "Granada", "lat": 36.7517403026945, "lon": -3.52087794177055
},
{ "name": "Instituto de Enfermedades Neurológicas de Castilla-La Mancha", "municipio": "Guadalajara", "provincia": "Guadalajara", "lat": 40.6401363280629, "lon": -3.1722550464828
},
{ "name": "Hospital Universitario de Guadalajara", "municipio": "Guadalajara", "provincia": "Guadalajara", "lat": 40.6190542704654, "lon": -3.15218345743295
},
{ "name": "U.R.R. de Enfermos Psíquicos Alcohete", "municipio": "Yebes", "provincia": "Guadalajara", "lat": 40.512468905, "lon": -3.10232499999989
},
{ "name": "Organización Sanitaria Integrada Debagoiena", "municipio": "Arrasate/Mondragón", "provincia": "Guipúzcoa", "lat": 43.0633136894225, "lon": -2.48235473910779
},
{ "name": "Hospital Aita Menni", "municipio": "Arrasate/Mondragón", "provincia": "Guipúzcoa", "lat": 43.0626046394486, "lon": -2.53027966316597
},
{ "name": "Hospital Psiquiátrico San Juan de Dios", "municipio": "Arrasate/Mondragón", "provincia": "Guipúzcoa", "lat": 43.06345, "lon": -2.53038
},
{ "name": "Policlínica Gipuzkoa", "municipio": "Donostia/San Sebastián", "provincia": "Guipúzcoa", "lat": 43.2900686488836, "lon": -1.98159604939701
},
{ "name": "Mutualia Clínica Pakea", "municipio": "Donostia/San Sebastián", "provincia": "Guipúzcoa", "lat": 43.3115534809857, "lon": -2.01343493617617
},
{ "name": "Fundación Onkologikoa Fundazioa", "municipio": "Donostia/San Sebastián", "provincia": "Guipúzcoa", "lat": 43.2914235833863, "lon": -1.97381724118532
},
{ "name": "Hospital San Juan de Dios Donostia", "municipio": "Donostia/San Sebastián", "provincia": "Guipúzcoa", "lat": 43.3003484707139, "lon": -1.97725049999991
},
{ "name": "Hospital Ricardo Bermingham", "municipio": "Donostia/San Sebastián", "provincia": "Guipúzcoa", "lat": 43.3045568461708, "lon": -2.00081779995617
},
{ "name": "Hospital Universitario Donostia", "municipio": "Donostia/San Sebastián", "provincia": "Guipúzcoa", "lat": 43.2969730758618, "lon": -1.9667107784482
},
{ "name": "Hospital de Mendaro (Osi Bajo Deba)", "municipio": "Mendaro", "provincia": "Guipúzcoa", "lat": 43.2524700000001, "lon": -2.38522242600675
},
{ "name": "Clínica Santa María de La Asunción (Inviza, S. A.)", "municipio": "Tolosa", "provincia": "Guipúzcoa", "lat": 43.1308585326044, "lon": -2.07381895420968
},
{ "name": "Sanatorio Usurbil, S. L.", "municipio": "Usurbil", "provincia": "Guipúzcoa", "lat": 43.2729828348434, "lon": -2.06117373576097
},
{ "name": "Hospital de Zumarraga (Osi Goierri - Alto Urola)", "municipio": "Zumárraga", "provincia": "Guipúzcoa", "lat": 43.0829850928185, "lon": -2.31584856608765
},
{ "name": "Hospital Bidasoa (Osi Bidasoa)", "municipio": "Hondarribia", "provincia": "Guipúzcoa", "lat": 43.36302, "lon": -1.82652962199995
},
{ "name": "Clínica Los Naranjos", "municipio": "Huelva", "provincia": "Huelva", "lat": 37.2624309220094, "lon": -6.94927309117662
},
{ "name": "Hospital Quironsalud Huelva", "municipio": "Huelva", "provincia": "Huelva", "lat": 37.2675201559219, "lon": -6.95674129386117
},
{ "name": "Hospital Universitario Juan Ramón Jiménez", "municipio": "Huelva", "provincia": "Huelva", "lat": 37.280538, "lon": -6.92651474999997
},
{ "name": "Hospital Virgen de La Bella", "municipio": "Lepe", "provincia": "Huelva", "lat": 37.2584827333771, "lon": -7.19382853538008
},
{ "name": "Hospital Infanta Elena", "municipio": "Huelva", "provincia": "Huelva", "lat": 37.2746640597371, "lon": -6.91352842381764
},
{ "name": "Hospital de Riotinto", "municipio": "Minas de Riotinto", "provincia": "Huelva", "lat": 37.6922944637891, "lon": -6.5972701151826
},
{ "name": "Hospital Vázquez  Díaz", "municipio": "Huelva", "provincia": "Huelva", "lat": 37.2922134042617, "lon": -6.89862376186625
},
{ "name": "Hospital Viamed Santiago", "municipio": "Huesca", "provincia": "Huesca", "lat": 42.1413549775232, "lon": -0.417147653615359
},
{ "name": "Hospital de Barbastro", "municipio": "Barbastro", "provincia": "Huesca", "lat": 42.0141100567877, "lon": 0.143800235295771
},
{ "name": "Hospital Universitario San Jorge", "municipio": "Huesca", "provincia": "Huesca", "lat": 42.1324680277571, "lon": -0.417553920624357
},
{ "name": "Centro Sanitario Bajo Cinca-Baix Cinca", "municipio": "Fraga", "provincia": "Huesca", "lat": 41.5245779655005, "lon": 0.339448263062593
},
{ "name": "Hospital Sagrado Corazón de Jesús", "municipio": "Huesca", "provincia": "Huesca", "lat": 42.1410416847192, "lon": -0.401131049108471
},
{ "name": "Hospital de Jaca Salud", "municipio": "Jaca", "provincia": "Huesca", "lat": 42.5797625985054, "lon": -0.5407955551089
},
{ "name": "Hospital de Alta Resolución de Alcalá La Real", "municipio": "Alcalá la Real", "provincia": "Jaén", "lat": 37.4555397061679, "lon": -3.92496432224425
},
{ "name": "Hospital de Alta Resolución de Alcaudete", "municipio": "Alcaudete", "provincia": "Jaén", "lat": 37.5869086239252, "lon": -4.08075428864908
},
{ "name": "Hospital Alto Guadalquivir", "municipio": "Andújar", "provincia": "Jaén", "lat": 38.0383965000001, "lon": -4.04812575
},
{ "name": "Clínica Cristo Rey", "municipio": "Jaén", "provincia": "Jaén", "lat": 37.7755784213168, "lon": -3.78905721703507
},
{ "name": "Centro de Rehabilitación Psicosocial Santo Cristo de Los Milagros", "municipio": "Huesca", "provincia": "Huesca", "lat": 42.160525, "lon": -0.394599519999815
},
{ "name": "Hospital Metropolitano de Jaén", "municipio": "Jaén", "provincia": "Jaén", "lat": 37.7750925660316, "lon": -3.80391476178539
},
{ "name": "Hospital Doctor  Sagaz", "municipio": "Jaén", "provincia": "Jaén", "lat": 37.763005080073, "lon": -3.79873172503687
},
{ "name": "Hospital Puerta de Andalucía", "municipio": "Jaén", "provincia": "Jaén", "lat": 37.7821772055834, "lon": -3.76549851395851
},
{ "name": "Centro Hospitalario de Alta Resolución de Cazorla", "municipio": "Cazorla", "provincia": "Jaén", "lat": 37.9184676517526, "lon": -3.05008277628718
},
{ "name": "Hospital Universitario de Jaén", "municipio": "Jaén", "provincia": "Jaén", "lat": 37.7743389353395, "lon": -3.79143169233657
},
{ "name": "Hospital Materno-Infantil del H.U. de Jaén", "municipio": "Jaén", "provincia": "Jaén", "lat": 37.7743389353395, "lon": -3.79143169233657
},
{ "name": "Hospital Neurotraumatológico del H.U. de Jaén", "municipio": "Jaén", "provincia": "Jaén", "lat": 37.7821772055834, "lon": -3.76549851395851
},
{ "name": "Hospital  San Agustín", "municipio": "Linares", "provincia": "Jaén", "lat": 38.089674, "lon": -3.6444353721426
},
{ "name": "Regla Hm Hospitales", "municipio": "León", "provincia": "León", "lat": 42.6009361013043, "lon": -5.56747734332617
},
{ "name": "Hospital San Juan de La Cruz", "municipio": "Úbeda", "provincia": "Jaén", "lat": 38.0149991745558, "lon": -3.37916005435687
},
{ "name": "Hospital Hm San Francisco", "municipio": "León", "provincia": "León", "lat": 42.5899897543714, "lon": -5.57257581764674
},
{ "name": "Hospital Monte San Isidro (Complejo Asistencial Universitario de León)", "municipio": "León", "provincia": "León", "lat": 42.6392265982932, "lon": -5.59193384660477
},
{ "name": "Hospital de La Reina", "municipio": "Ponferrada", "provincia": "León", "lat": 42.5413974575252, "lon": -6.59296564312984
},
{ "name": "Hospital de Alta Resolución Sierra de Segura", "municipio": "Puente de Génave", "provincia": "Jaén", "lat": 38.34811, "lon": -2.8268685889999
},
{ "name": "Hospital Santa Isabel (Complejo Asistencial Universitario de León)", "municipio": "León", "provincia": "León", "lat": 42.5765635145709, "lon": -5.54359111809674
},
{ "name": "Hospital San Juan de Dios León", "municipio": "San Andrés del Rabanedo", "provincia": "León", "lat": 42.607647, "lon": -5.593572
},
{ "name": "Hospital El Bierzo", "municipio": "Ponferrada", "provincia": "León", "lat": 42.5711752833708, "lon": -6.64269604755259
},
{ "name": "Hospital Valle de Laciana", "municipio": "Villablino", "provincia": "León", "lat": 42.9410108546309, "lon": -6.32438419460783
},
{ "name": "Sant Joan de Deu Terres de Lleida", "municipio": "Almacelles", "provincia": "Lleida", "lat": 41.7355839472763, "lon": 0.443754000250465
},
{ "name": "Residencia Terraferma", "municipio": "Alpicat", "provincia": "Lleida", "lat": 41.685296545, "lon": 0.543930000000159
},
{ "name": "Hestia Balaguer.", "municipio": "Balaguer", "provincia": "Lleida", "lat": 41.7889205313693, "lon": 0.816428263843306
},
{ "name": "Clínica Ponferrada Recoletas", "municipio": "Ponferrada", "provincia": "León", "lat": 42.5560715822304, "lon": -6.61577752938007
},
{ "name": "Clinica Perpetuo Socorro de Lérida, Grupo Hla, Slu", "municipio": "Lleida", "provincia": "Lleida", "lat": 41.6144221085177, "lon": 0.618903131138723
},
{ "name": "Clinica Psiquiátrica Bellavista", "municipio": "Lleida", "provincia": "Lleida", "lat": 41.6268881029777, "lon": 0.607974469473106
},
{ "name": "Hospital Jaume Nadal Meroles", "municipio": "Lleida", "provincia": "Lleida", "lat": 41.6100997718565, "lon": 0.617328183045856
},
{ "name": "Vithas Hospital Montserrat", "municipio": "Lleida", "provincia": "Lleida", "lat": 41.6128106786023, "lon": 0.620683774626457
},
{ "name": "Hospital Santa Maria", "municipio": "Lleida", "provincia": "Lleida", "lat": 41.6228437502164, "lon": 0.616299495152589
},
{ "name": "Avantmedic", "municipio": "Lleida", "provincia": "Lleida", "lat": 41.6204057463212, "lon": 0.620049389260885
},
{ "name": "Hospital Sant Joan de Deu Lleida", "municipio": "Lleida", "provincia": "Lleida", "lat": 41.56104, "lon": 0.651697155000136
},
{ "name": "Hospital Universitari Arnau de Vilanova de Lleida.", "municipio": "Lleida", "provincia": "Lleida", "lat": 41.6259284399845, "lon": 0.613056102400719
},
{ "name": "Clinica Mi Nova Aliança", "municipio": "Lleida", "provincia": "Lleida", "lat": 41.6220992647873, "lon": 0.626497125165884
},
{ "name": "Fundacio Sant Hospital.", "municipio": "Seu d'Urgell, La", "provincia": "Lleida", "lat": 42.3548628265336, "lon": 1.46072311296103
},
{ "name": "Castell D'Oliana Residencial,S.L", "municipio": "Oliana", "provincia": "Lleida", "lat": 42.0689796573591, "lon": 1.31303206145117
},
{ "name": "Espitau Val D'Aran", "municipio": "Vielha e Mijaran", "provincia": "Lleida", "lat": 42.7018140242219, "lon": 0.797268378390356
},
{ "name": "Hospital Comarcal del Pallars", "municipio": "Tremp", "provincia": "Lleida", "lat": 42.1645984659053, "lon": 0.897088981317438
},
{ "name": "Centre Sanitari del Solsones, Fpc", "municipio": "Solsona", "provincia": "Lleida", "lat": 41.9933087670418, "lon": 1.51616200498989
},
{ "name": "Centro Sociosanitario de Convalecencia Los Jazmines", "municipio": "Haro", "provincia": "La Rioja", "lat": 42.5693342309135, "lon": -2.84532608076057
},
{ "name": "Fundación Hospital Calahorra", "municipio": "Calahorra", "provincia": "La Rioja", "lat": 42.3092007285208, "lon": -1.97552449949774
},
{ "name": "Centro Sociosanitario de Convalecencia Nuestra Señora Virgen del Carmen", "municipio": "Calahorra", "provincia": "La Rioja", "lat": 42.303075, "lon": -1.95985960899992
},
{ "name": "Hospital Universitario San Pedro", "municipio": "Logroño", "provincia": "La Rioja", "lat": 42.4539012645131, "lon": -2.42645795349284
},
{ "name": "Policlínico Riojano Nuestra Señora de Valvanera", "municipio": "Logroño", "provincia": "La Rioja", "lat": 42.451248541352, "lon": -2.42403946567998
},
{ "name": "Clínica Los Manzanos", "municipio": "Lardero", "provincia": "La Rioja", "lat": 42.41549, "lon": -2.47367977099998
},
{ "name": "Centro Asistencial Albelda de Iregua", "municipio": "Albelda de Iregua", "provincia": "La Rioja", "lat": 42.3639150000002, "lon": -2.47333561799991
},
{ "name": "Hospital de La Rioja", "municipio": "Logroño", "provincia": "La Rioja", "lat": 42.4682352706157, "lon": -2.44162678489818
},
{ "name": "Hospital Publico Da Mariña", "municipio": "Burela", "provincia": "Lugo", "lat": 43.6565316790001, "lon": -7.36378
},
{ "name": "Complexo Hospitalario Universitario de Lugo", "municipio": "Lugo", "provincia": "Lugo", "lat": 43.0203864224895, "lon": -7.53132395441941
},
{ "name": "Hospital Quirón Salud Lugo", "municipio": "Lugo", "provincia": "Lugo", "lat": 43.0119041595881, "lon": -7.5620411508454
},
{ "name": "Hospital Hm Valles", "municipio": "Alcalá de Henares", "provincia": "Madrid", "lat": 40.4830208556755, "lon": -3.36736788481738
},
{ "name": "Hospital Publico de Monforte", "municipio": "Monforte de Lemos", "provincia": "Lugo", "lat": 42.5256902191756, "lon": -7.51795148834663
},
{ "name": "Hospital Universitario Fundación Alcorcón", "municipio": "Alcorcón", "provincia": "Madrid", "lat": 40.3501795464829, "lon": -3.83523854177963
},
{ "name": "Hospital Quironsalud Sur", "municipio": "Alcorcón", "provincia": "Madrid", "lat": 40.3429909555947, "lon": -3.84860632889945
},
{ "name": "Hospital Ribera Polusa", "municipio": "Lugo", "provincia": "Lugo", "lat": 42.8963472660002, "lon": -7.56855
},
{ "name": "Hospital Universitario Príncipe de Asturias", "municipio": "Alcalá de Henares", "provincia": "Madrid", "lat": 40.5030733893335, "lon": -3.35129103600002
},
{ "name": "Hospital Universitario del Sureste - Empresa Publica Hospital del Sureste", "municipio": "Arganda del Rey", "provincia": "Madrid", "lat": 40.2961369664148, "lon": -3.44715324632114
},
{ "name": "Hospital del Tajo S.A.", "municipio": "Aranjuez", "provincia": "Madrid", "lat": 40.0546796405973, "lon": -3.61240441472631
},
{ "name": "Hospital de La Fuenfria", "municipio": "Cercedilla", "provincia": "Madrid", "lat": 40.739103, "lon": -4.05204974999998
},
{ "name": "Complejo Asistencial Benito Menni", "municipio": "Ciempozuelos", "provincia": "Madrid", "lat": 40.1562406975485, "lon": -3.61988413454617
},
{ "name": "Hospital Universitario Hm Monteprincipe", "municipio": "Boadilla del Monte", "provincia": "Madrid", "lat": 40.413078220141, "lon": -3.84387830429085
},
{ "name": "Centro San Juan de Dios Ciempozuelos", "municipio": "Ciempozuelos", "provincia": "Madrid", "lat": 40.1592328842692, "lon": -3.61065313584174
},
{ "name": "Hospital Asepeyo Madrid", "municipio": "Coslada", "provincia": "Madrid", "lat": 40.4370372578339, "lon": -3.53136240660166
},
{ "name": "Hospital Universitario del Henares", "municipio": "Coslada", "provincia": "Madrid", "lat": 40.4169187385778, "lon": -3.53084967640007
},
{ "name": "Hospital Universitario de Fuenlabrada", "municipio": "Fuenlabrada", "provincia": "Madrid", "lat": 40.2854126433275, "lon": -3.81429880362822
},
{ "name": "Hospital Los Madroños", "municipio": "Brunete", "provincia": "Madrid", "lat": 40.392765, "lon": -3.9932955
},
{ "name": "Hospital General de Villalba", "municipio": "Collado Villalba", "provincia": "Madrid", "lat": 40.6522684145884, "lon": -4.00482678464533
},
{ "name": "Hospital Universitario José Germain", "municipio": "Leganés", "provincia": "Madrid", "lat": 40.3315392393217, "lon": -3.77475712239436
},
{ "name": "Hospital Universitario José Germain", "municipio": "Leganés", "provincia": "Madrid", "lat": 40.3273602608922, "lon": -3.76762976741304
},
{ "name": "Hospital de Guadarrama", "municipio": "Guadarrama", "provincia": "Madrid", "lat": 40.6698022224808, "lon": -4.08553913845202
},
{ "name": "Casta Guadarrama", "municipio": "Guadarrama", "provincia": "Madrid", "lat": 40.6658787186926, "lon": -4.07655778100093
},
{ "name": "Hospital Universitario Severo Ochoa", "municipio": "Leganés", "provincia": "Madrid", "lat": 40.3228214520717, "lon": -3.77070963017928
},
{ "name": "Hospital Universitario de Getafe", "municipio": "Getafe", "provincia": "Madrid", "lat": 40.314710737707, "lon": -3.73769086457492
},
{ "name": "Fraternidad Muprespa, Mutua Colaboradora Con La Seguridad Social Nº 275", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.457088, "lon": -3.681234
},
{ "name": "Hospital Universitario La Moraleja", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.492278, "lon": -3.66246
},
{ "name": "Sanatorio Nuestra Señora del Rosario", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.432032, "lon": -3.679776
},
{ "name": "Fundación Instituto San José", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.3620930000001, "lon": -3.77489249999991
},
{ "name": "Hospital La Milagrosa S.A.", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.437027, "lon": -3.696273
},
{ "name": "Hospital Centro de Cuidados Laguna", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.400523, "lon": -3.747006
},
{ "name": "Hospital Beata María Ana", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.418073, "lon": -3.6689985
},
{ "name": "Clínica López Ibor", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4679240000001, "lon": -3.7244025
},
{ "name": "Clínica Cemtro", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4940240000001, "lon": -3.717216
},
{ "name": "Clínica Dr. León", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.407696, "lon": -3.67823250000004
},
{ "name": "Hospital Hm Nuevo Belén", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.45509, "lon": -3.65766749999995
},
{ "name": "Hospital Ruber Juan Bravo", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4326440000001, "lon": -3.676473
},
{ "name": "Sanatorio Esquerdo, S.A.", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.3819200000002, "lon": -3.75790050000001
},
{ "name": "Hospital Virgen del Mar", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.459554, "lon": -3.678552
},
{ "name": "Clínica Nuestra Señora de La Paz", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.456818, "lon": -3.6610965
},
{ "name": "Hospital Quironsalud San José", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.440537, "lon": -3.674484
},
{ "name": "Hospital de La V.O.T. de San Francisco de Asís", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.409055, "lon": -3.7139264999999
},
{ "name": "Alm. Univass S.L.", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.3717410000001, "lon": -3.72762449999993
},
{ "name": "Hospital Universitario Hm Sanchinarro", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4892450000001, "lon": -3.66623549999991
},
{ "name": "Hospital Ha Universitario Moncloa", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.433193, "lon": -3.73376699999989
},
{ "name": "Hospital Nuestra Señora de América", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4497890000001, "lon": -3.6517275
},
{ "name": "Hospital San Francisco de Asís", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.442517, "lon": -3.68306549999994
},
{ "name": "Hospital Ruber Internacional", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4892450000001, "lon": -3.71511450000003
},
{ "name": "Hospital Hestia Madrid", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.5846147258441, "lon": -3.70589236292204
},
{ "name": "Hospital Viamed Santa Elena, S.L", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.44573, "lon": -3.71710349999995
},
{ "name": "Hospital Md Anderson Cáncer Center Madrid", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.470678, "lon": -3.666474
},
{ "name": "Hospital Universitario Fundación Jiménez Díaz", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4385660000002, "lon": -3.71888549999994
},
{ "name": "Hospital Pardo de Aravaca", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4663400000001, "lon": -3.78345149999996
},
{ "name": "Clínica San Miguel", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.459842, "lon": -3.660489
},
{ "name": "Clínica Isadora S.A.", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4571600000001, "lon": -3.71643749999998
},
{ "name": "Hospital San Rafael", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.451958, "lon": -3.681486
},
{ "name": "Hospital Universitario La Zarzuela", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4623980000001, "lon": -3.784068
},
{ "name": "Hospital San Camilo", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.432707, "lon": -3.67776449999991
},
{ "name": "Clínica La Luz, S.L.", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.44411, "lon": -3.713985
},
{ "name": "Hospital Fuensanta", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4401950000001, "lon": -3.63998249999997
},
{ "name": "Hospital Universitario de La Princesa", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4344260000001, "lon": -3.67572150000001
},
{ "name": "Hospital Universitario Hm Madrid", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4313300000001, "lon": -3.70680749999991
},
{ "name": "Hospital Central de La Defensa Gómez Ulla", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.3877247092128, "lon": -3.745089
},
{ "name": "Clínica Universidad de Navarra", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.447863, "lon": -3.624831
},
{ "name": "Hospital Infantil Universitario Niño Jesús", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.413861, "lon": -3.67697250000003
},
{ "name": "Hospital Universitario Santa Cristina", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.421403, "lon": -3.6703935
},
{ "name": "Hospital Universitario 12 de Octubre", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.3799440975018, "lon": -3.69670270381016
},
{ "name": "Hospital Universitario Clínico San Carlos", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4398534273537, "lon": -3.71898462484091
},
{ "name": "Hospital Universitario Ramón y Cajal", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4943757164789, "lon": -3.70009223710036
},
{ "name": "Hospital Psiquiátrico Doctor Rodríguez Lafora", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.536801, "lon": -3.785526
},
{ "name": "Hospital General Universitario Gregorio Marañón", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.41936, "lon": -3.669399
},
{ "name": "Hospital Universitario La Paz", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.480407, "lon": -3.685905
},
{ "name": "Hospital Carlos Wii", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4746740000001, "lon": -3.69386099999986
},
{ "name": "Instituto Provincial de Rehabilitación", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.4331120000001, "lon": -3.6727244999999
},
{ "name": "Servicio Madrileño de Salud", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.483845, "lon": -3.60808650000001
},
{ "name": "Hospital de Cantoblanco", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.5327780000001, "lon": -3.782214
},
{ "name": "Hospital Universitario Infanta Leonor", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.3853580000001, "lon": -3.61858949999993
},
{ "name": "Hospital Central de La Cruz Roja, San José y Santa Adela", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.447233, "lon": -3.70694249999997
},
{ "name": "Hospital Universitario Puerta de Hierro Majadahonda", "municipio": "Majadahonda", "provincia": "Madrid", "lat": 40.4517594965376, "lon": -3.87625063627434
},
{ "name": "Fremap Hospital Majadahonda", "municipio": "Majadahonda", "provincia": "Madrid", "lat": 40.4634021854117, "lon": -3.86635500089494
},
{ "name": "Hospital Virgen de La Torre", "municipio": "Madrid", "provincia": "Madrid", "lat": 40.381137, "lon": -3.61910249999994
},
{ "name": "Hospital Universitario Rey Juan Carlos", "municipio": "Móstoles", "provincia": "Madrid", "lat": 40.3389584515408, "lon": -3.8690561855741
},
{ "name": "Hospital Universitario Hm Puerta del Sur", "municipio": "Móstoles", "provincia": "Madrid", "lat": 40.3144286028664, "lon": -3.85686666502255
},
{ "name": "Hospital Universitario de Móstoles", "municipio": "Móstoles", "provincia": "Madrid", "lat": 40.31571240019, "lon": -3.8783528529197
},
{ "name": "Hospital Universitario Infanta Cristina", "municipio": "Parla", "provincia": "Madrid", "lat": 40.2192582223153, "lon": -3.78215590827512
},
{ "name": "Hospital Universitario Quironsalud Madrid", "municipio": "Pozuelo de Alarcón", "provincia": "Madrid", "lat": 40.4026937077442, "lon": -3.78444372661431
},
{ "name": "Hm Hospitales 1.989, S.A.", "municipio": "Rivas-Vaciamadrid", "provincia": "Madrid", "lat": 40.3443745221156, "lon": -3.52503846380358
},
{ "name": "Hospital Universitario Infanta Sofía", "municipio": "San Sebastián de los Reyes", "provincia": "Madrid", "lat": 40.5587099444862, "lon": -3.6115589290784
},
{ "name": "Hospital Universitario de Torrejón", "municipio": "Torrejón de Ardoz", "provincia": "Madrid", "lat": 40.4647184907092, "lon": -3.43692829240001
},
{ "name": "Hospital Quirón Salud Valle del Henares", "municipio": "Torrejón de Ardoz", "provincia": "Madrid", "lat": 40.4648233465706, "lon": -3.44305721092212
},
{ "name": "Hospital Universitario Hm Torrelodones", "municipio": "Torrelodones", "provincia": "Madrid", "lat": 40.5700202847099, "lon": -3.92601226138379
},
{ "name": "Hospital Universitario Infanta Elena", "municipio": "Valdemoro", "provincia": "Madrid", "lat": 40.1972097043015, "lon": -3.69584698915412
},
{ "name": "Hospital Vithas Xanit Internacional", "municipio": "Benalmádena", "provincia": "Málaga", "lat": 36.5940766499714, "lon": -4.55850655711828
},
{ "name": "Hospital  de Antequera", "municipio": "Antequera", "provincia": "Málaga", "lat": 37.03215302514, "lon": -4.53033818621986
},
{ "name": "Hospital Virgen de La Poveda", "municipio": "Villa del Prado", "provincia": "Madrid", "lat": 40.245147, "lon": -4.278006
},
{ "name": "Fundación Cudeca. Centro de Cuidados Paliativos", "municipio": "Benalmádena", "provincia": "Málaga", "lat": 36.6033908637564, "lon": -4.54470234060892
},
{ "name": "Hospital El Escorial", "municipio": "San Lorenzo de El Escorial", "provincia": "Madrid", "lat": 40.607757, "lon": -4.11632550000002
},
{ "name": "Hospital de Alta Resolución de Benalmádena", "municipio": "Benalmádena", "provincia": "Málaga", "lat": 36.5824201881906, "lon": -4.56609755424734
},
{ "name": "Hospital Vithas Xanit Estepona", "municipio": "Estepona", "provincia": "Málaga", "lat": 36.4281583655768, "lon": -5.13855341433464
},
{ "name": "Clínicas del Sur Slu", "municipio": "Estepona", "provincia": "Málaga", "lat": 36.4330440000001, "lon": -5.16794528126928
},
{ "name": "Hospital Psiquiátrico San Francisco de Asís", "municipio": "Málaga", "provincia": "Málaga", "lat": 36.7293008664956, "lon": -4.36837249001667
},
{ "name": "Hospital El Ángel", "municipio": "Málaga", "provincia": "Málaga", "lat": 36.7150351429395, "lon": -4.45321674785038
},
{ "name": "Hm El Pilar", "municipio": "Málaga", "provincia": "Málaga", "lat": 36.7216615109643, "lon": -4.4041995
},
{ "name": "Centro Asistencial San Juan de Dios", "municipio": "Málaga", "provincia": "Málaga", "lat": 36.7578959166264, "lon": -4.42563467696948
},
{ "name": "Hospital de Alta Resolución de Estepona", "municipio": "Estepona", "provincia": "Málaga", "lat": 36.473895, "lon": -5.14147506899997
},
{ "name": "Hm Málaga", "municipio": "Málaga", "provincia": "Málaga", "lat": 36.7234727221711, "lon": -4.45397657729808
},
{ "name": "Centro Asistencial Hnas. Hospitalarias del  Sagrado Corazón de Jesús", "municipio": "Málaga", "provincia": "Málaga", "lat": 36.7334720466272, "lon": -4.42207193311782
},
{ "name": "Hm Gálvez", "municipio": "Málaga", "provincia": "Málaga", "lat": 36.7208378381904, "lon": -4.41938281418425
},
{ "name": "Hospital Vithas Parque San Antonio", "municipio": "Málaga", "provincia": "Málaga", "lat": 36.7230792578337, "lon": -4.39754254830035
},
{ "name": "Hospital Quironsalud Málaga", "municipio": "Málaga", "provincia": "Málaga", "lat": 36.6841099694732, "lon": -4.45803924992788
},
{ "name": "Hospital Civil", "municipio": "Málaga", "provincia": "Málaga", "lat": 36.7274873633777, "lon": -4.43024708385639
},
{ "name": "Hospital Universitario Regional de Málaga", "municipio": "Málaga", "provincia": "Málaga", "lat": 36.7215111610904, "lon": -4.44325912143557
},
{ "name": "Centro de Reproducción Asistida de Marbella (Ceram)", "municipio": "Marbella", "provincia": "Málaga", "lat": 36.5167400394138, "lon": -4.89701370537824
},
{ "name": "Hospital Universitario Virgen de La Victoria", "municipio": "Málaga", "provincia": "Málaga", "lat": 36.7321110000001, "lon": -4.45208159599997
},
{ "name": "Hospital Materno Infantil del H.U.R.  de  Málaga", "municipio": "Málaga", "provincia": "Málaga", "lat": 36.7275633720198, "lon": -4.42825517151971
},
{ "name": "Hospital Ochoa", "municipio": "Marbella", "provincia": "Málaga", "lat": 36.5078623264186, "lon": -4.87860497325613
},
{ "name": "HTC Marbella International Hospital", "municipio": "Marbella", "provincia": "Málaga", "lat": 36.4821317927485, "lon": -4.97198074895977
},
{ "name": "Hospital Quironsalud Marbella", "municipio": "Marbella", "provincia": "Málaga", "lat": 36.5089842743328, "lon": -4.86694468556942
},
{ "name": "Helicópteros Sanitarios Hospital", "municipio": "Marbella", "provincia": "Málaga", "lat": 36.4781461757458, "lon": -4.99565533724734
},
{ "name": "Hospital Costa del Sol", "municipio": "Marbella", "provincia": "Málaga", "lat": 36.5189400000001, "lon": -4.85106898599997
},
{ "name": "Hospital de La Serranía", "municipio": "Ronda", "provincia": "Málaga", "lat": 36.7140403201022, "lon": -5.13682344045964
},
{ "name": "Hospital Marítimo de  Torremolinos", "municipio": "Torremolinos", "provincia": "Málaga", "lat": 36.6357157235389, "lon": -4.48967277352205
},
{ "name": "Hospital de La Axarquia", "municipio": "Vélez-Málaga", "provincia": "Málaga", "lat": 36.7510137022815, "lon": -4.09166434611637
},
{ "name": "Hospital Internacional Hm Santa Elena", "municipio": "Torremolinos", "provincia": "Málaga", "lat": 36.6446800000001, "lon": -4.48592
},
{ "name": "Hospital Valle de Guadalhorce de Cartama", "municipio": "Málaga", "provincia": "Málaga", "lat": 36.715025, "lon": -4.65162428399998
},
{ "name": "Clínica El Seranil", "municipio": "Vélez-Málaga", "provincia": "Málaga", "lat": 36.7131279576028, "lon": -4.32448274683611
},
{ "name": "Hospital Comarcal del Noroeste", "municipio": "Caravaca de la Cruz", "provincia": "Murcia", "lat": 38.1041448698199, "lon": -1.86795847583988
},
{ "name": "Hospital Centro Medico Virgen de La Caridad Caravaca", "municipio": "Caravaca de la Cruz", "provincia": "Murcia", "lat": 38.105811, "lon": -1.86809170070188
},
{ "name": "Hospital Viamed San José", "municipio": "Alcantarilla", "provincia": "Murcia", "lat": 37.97486601687, "lon": -1.22513144975278
},
{ "name": "Hospital Ntra. Sra. del Perpetuo Socorro", "municipio": "Cartagena", "provincia": "Murcia", "lat": 37.6139953544348, "lon": -0.996764987650636
},
{ "name": "Hospital C. M. Virgen de La Caridad Cartagena", "municipio": "Cartagena", "provincia": "Murcia", "lat": 37.6151878674108, "lon": -0.990331100242713
},
{ "name": "Santo y Real Hospital de Caridad", "municipio": "Cartagena", "provincia": "Murcia", "lat": 37.6252874004812, "lon": -0.996583997594087
},
{ "name": "Hospital Perpetuo Socorro Alameda", "municipio": "Cartagena", "provincia": "Murcia", "lat": 37.6149596960874, "lon": -0.99543753551842
},
{ "name": "Hospital General Universitario Santa Lucia", "municipio": "Cartagena", "provincia": "Murcia", "lat": 37.596015, "lon": -0.964255499999865
},
{ "name": "Hospital Santa María del Rosell", "municipio": "Cartagena", "provincia": "Murcia", "lat": 37.6071075148595, "lon": -0.976432196087387
},
{ "name": "Fundación Hospital Real Piedad", "municipio": "Cehegín", "provincia": "Murcia", "lat": 38.0966879793361, "lon": -1.79916774916438
},
{ "name": "Ribera Hospital de Molina", "municipio": "Molina de Segura", "provincia": "Murcia", "lat": 38.0608043649192, "lon": -1.21327129746726
},
{ "name": "Hospital Virgen del Alcázar de Lorca", "municipio": "Lorca", "provincia": "Murcia", "lat": 37.6689175591999, "lon": -1.69560141089431
},
{ "name": "Hospital de La Vega Lorenzo Guirao", "municipio": "Cieza", "provincia": "Murcia", "lat": 38.2306841281763, "lon": -1.41141630254094
},
{ "name": "Hospital Rafael Méndez", "municipio": "Lorca", "provincia": "Murcia", "lat": 37.6869887680938, "lon": -1.67038809342785
},
{ "name": "Hospital  Ibermutuamur - Patología Laboral", "municipio": "Murcia", "provincia": "Murcia", "lat": 38.0085618934157, "lon": -1.14879968344968
},
{ "name": "Sanatorio Dr. Muñoz", "municipio": "Murcia", "provincia": "Murcia", "lat": 37.9280685161258, "lon": -1.1648672149945
},
{ "name": "Ita Clinic Bcn, S L", "municipio": "Murcia", "provincia": "Murcia", "lat": 37.9354640000001, "lon": -1.16878783199996
},
{ "name": "Hospital Mesa del Castillo", "municipio": "Murcia", "provincia": "Murcia", "lat": 37.9686373583008, "lon": -1.1295081260314
},
{ "name": "Hospital Quironsalud Murcia", "municipio": "Murcia", "provincia": "Murcia", "lat": 37.9780052900341, "lon": -1.11864455802402
},
{ "name": "Hospital La Vega Grupo Ha", "municipio": "Murcia", "provincia": "Murcia", "lat": 37.9925872049695, "lon": -1.1332959932684
},
{ "name": "Hospital General Universitario Reina Sofía", "municipio": "Murcia", "provincia": "Murcia", "lat": 37.9820033162036, "lon": -1.12076553540288
},
{ "name": "Hospital General Universitario Los Arcos del Mar Menor", "municipio": "San Javier", "provincia": "Murcia", "lat": 37.8162933004458, "lon": -0.85705204164725
},
{ "name": "Hospital Psiquiátrico Román Alberca", "municipio": "Murcia", "provincia": "Murcia", "lat": 37.9417704199319, "lon": -1.1653226976166
},
{ "name": "Hospital Clínico Universitario Virgen de La Arrixaca", "municipio": "Murcia", "provincia": "Murcia", "lat": 38.0242980599795, "lon": -1.16437448223661
},
{ "name": "Hospital de Cuidados Medios Villademar", "municipio": "San Pedro del Pinatar", "provincia": "Murcia", "lat": 37.8281803696177, "lon": -0.793061224953647
},
{ "name": "Hospital G. Universitario J.M. Morales Meseguer", "municipio": "Murcia", "provincia": "Murcia", "lat": 37.9951389469655, "lon": -1.13047402989531
},
{ "name": "Clínica Psicogeriatría Josefina Arregui", "municipio": "Altsasu/Alsasua", "provincia": "Navarra", "lat": 42.8995246799626, "lon": -2.17180088340092
},
{ "name": "Centro Hospitalario Benito Menni", "municipio": "Baztan", "provincia": "Navarra", "lat": 43.1434516505176, "lon": -1.53345149482345
},
{ "name": "Hospital Virgen del Castillo", "municipio": "Yecla", "provincia": "Murcia", "lat": 38.6160439760803, "lon": -1.10595458693433
},
{ "name": "Hospital San Juan de Dios", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.6337404454672, "lon": -0.888077792255729
},
{ "name": "Centro Neuropsiquiátrico Nuestra Señora del Carmen", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.6770277000759, "lon": -0.985793258783758
},
{ "name": "Unidad de Rehabilitación de Larga Estancia", "municipio": "Sádaba", "provincia": "Zaragoza", "lat": 42.2757150000002, "lon": -1.26776593199997
},
{ "name": "Unidad Rehabilitadora de Media Estancia Profesor Rey Ardid", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.6896248325609, "lon": -0.889697490983394
},
{ "name": "Hospital Maz", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.685331383104, "lon": -0.87080559042073
},
{ "name": "Clínica Montpellier, Grupo Ha,  S.A.U", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.635955001385, "lon": -0.912675750216351
},
{ "name": "Hospital Quironsalud Zaragoza", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.6353550142213, "lon": -0.893185890998836
},
{ "name": "Hospital Viamed Montecanal", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.6372843197244, "lon": -0.950305868284431
},
{ "name": "Hospital Royo Villanova", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.6927286566739, "lon": -0.862215705522487
},
{ "name": "Hospital Hernán Cortes Miraflores", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.6426394132668, "lon": -0.880757067718832
},
{ "name": "Hospital Nuestra Señora de Gracia", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.6520047463213, "lon": -0.886625809625343
},
{ "name": "Hospital General de La Defensa En Zaragoza", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.6309951107393, "lon": -0.905766574932215
},
{ "name": "Centro de Rehabilitación Psicosocial Nuestra Señora del Pilar", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.6462827363379, "lon": -0.90899513904435
},
{ "name": "Hospital Universitario Miguel Servet", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.6356129911132, "lon": -0.900492617115788
},
{ "name": "Hospital de Rehabilitación Psiquiátrica Prisma", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.7182356019175, "lon": -0.833183388804059
},
{ "name": "Hospital Comarcal", "municipio": "Melilla", "provincia": "Melilla", "lat": 35.2858731756883, "lon": -2.94740602914186
},
{ "name": "Hospital Clínico Universitario Lozano Blesa", "municipio": "Zaragoza", "provincia": "Zaragoza", "lat": 41.6436454437938, "lon": -0.903638619481796
},
{ "name": "Hospital Universitario de Ceuta", "municipio": "Ceuta", "provincia": "Ceuta", "lat": 35.87878, "lon": -5.34481931999989
},
{ "name": "Fundación Hospital de Avilés", "municipio": "Avilés", "provincia": "Asturias", "lat": 43.5556262253244, "lon": -5.92523984145487
},
{ "name": "Hospital Universitario San Agustín", "municipio": "Avilés", "provincia": "Asturias", "lat": 43.5503578680021, "lon": -5.93741027987221
},
{ "name": "Hospital Publico de Verin", "municipio": "Verín", "provincia": "Ourense", "lat": 41.9440577109827, "lon": -7.43436942967242
},
{ "name": "Hospital Carmen y Severo Ochoa", "municipio": "Cangas del Narcea", "provincia": "Asturias", "lat": 43.1696288363162, "lon": -6.54368166094071
},
{ "name": "Hospital Gijón", "municipio": "Gijón", "provincia": "Asturias", "lat": 43.5376065220729, "lon": -5.65818269608747
},
{ "name": "Hospital  Begoña", "municipio": "Gijón", "provincia": "Asturias", "lat": 43.5352945289977, "lon": -5.64780161518263
},
{ "name": "Hospital Covadonga", "municipio": "Gijón", "provincia": "Asturias", "lat": 43.5318160872735, "lon": -5.64854389004751
},
{ "name": "Hospital de Jarrio", "municipio": "Coaña", "provincia": "Asturias", "lat": 43.5367201540507, "lon": -6.75100683313855
},
{ "name": "Hospital Cruz Roja Gijón", "municipio": "Gijón", "provincia": "Asturias", "lat": 43.538354213717, "lon": -5.65492950568409
},
{ "name": "Centro de Tratamiento Integral Montevil", "municipio": "Gijón", "provincia": "Asturias", "lat": 43.5276789421104, "lon": -5.67276382315873
},
{ "name": "Clínica Psiquiátrica Somio", "municipio": "Gijón", "provincia": "Asturias", "lat": 43.5460497182759, "lon": -5.60963640244671
},
{ "name": "Centro Terapéutico Vista Alegre", "municipio": "Gijón", "provincia": "Asturias", "lat": 43.5327161909516, "lon": -5.62831559908244
},
{ "name": "Hospital de Jove", "municipio": "Gijón", "provincia": "Asturias", "lat": 43.5502471302389, "lon": -5.69900484778157
},
{ "name": "Hospital Universitario de Cabueñes", "municipio": "Gijón", "provincia": "Asturias", "lat": 43.523898830919, "lon": -5.61295192151425
},
{ "name": "Fundación Sanatorio Adaro", "municipio": "Langreo", "provincia": "Asturias", "lat": 43.2919061035259, "lon": -5.67541485706039
},
{ "name": "Centro Salud Mental Pérez Espinosa", "municipio": "Llanera", "provincia": "Asturias", "lat": 43.4325941543968, "lon": -5.80737010516538
},
{ "name": "Clínica San Rafael", "municipio": "Oviedo", "provincia": "Asturias", "lat": 43.381011906263, "lon": -5.82871757284971
},
{ "name": "Hospital Valle del Nalón", "municipio": "Langreo", "provincia": "Asturias", "lat": 43.3268101225493, "lon": -5.72025015003163
},
{ "name": "Centro Medico de Asturias", "municipio": "Oviedo", "provincia": "Asturias", "lat": 43.3415057660578, "lon": -5.87200051797265
},
{ "name": "Clínica Asturias", "municipio": "Oviedo", "provincia": "Asturias", "lat": 43.3676445817416, "lon": -5.8560915910324
},
{ "name": "Hospital Monte Naranco", "municipio": "Oviedo", "provincia": "Asturias", "lat": 43.369924320054, "lon": -5.87133135570349
},
{ "name": "Cti de La Corredoria", "municipio": "Oviedo", "provincia": "Asturias", "lat": 43.3824673697288, "lon": -5.81991505910918
},
{ "name": "Hospital Universitario Central de Asturias", "municipio": "Oviedo", "provincia": "Asturias", "lat": 43.3732068756609, "lon": -5.82621503796514
},
{ "name": "Hospital del Oriente de Asturias Francisco Grande Covián", "municipio": "Parres", "provincia": "Asturias", "lat": 43.3828946902109, "lon": -5.190309
},
{ "name": "Hospital de Luarca", "municipio": "Valdés", "provincia": "Asturias", "lat": 43.5460692563508, "lon": -6.52630639754392
},
{ "name": "Área Psiquiátrica del Centro Asistencial San Juan de Dios", "municipio": "Palencia", "provincia": "Palencia", "lat": 42.0040877633974, "lon": -4.54409880525503
},
{ "name": "Hospital Recoletas de Palencia", "municipio": "Palencia", "provincia": "Palencia", "lat": 42.0159248701023, "lon": -4.54020661503841
},
{ "name": "Hospital Psiquiátrico San Luis", "municipio": "Palencia", "provincia": "Palencia", "lat": 41.9926122017981, "lon": -4.51262955059769
},
{ "name": "Hospital San Telmo (Complejo Asistencial Universitario de Palencia)", "municipio": "Palencia", "provincia": "Palencia", "lat": 41.9948827979525, "lon": -4.51715217809544
},
{ "name": "Hospital Rio Carrión (Complejo Asistencial Universitario de Palencia)", "municipio": "Palencia", "provincia": "Palencia", "lat": 42.0026223524696, "lon": -4.53717905652843
},
{ "name": "Hospital Insular de Lanzarote", "municipio": "Arrecife", "provincia": "Las Palmas", "lat": 28.9618670515936, "lon": -13.5440041859275
},
{ "name": "Clínica Bandama", "municipio": "Palmas de Gran Canaria, Las", "provincia": "Las Palmas", "lat": 28.0552512783773, "lon": -15.4626910881182
},
{ "name": "Instituto Oftalmológico Fernández-Vega", "municipio": "Oviedo", "provincia": "Asturias", "lat": 43.3690950000001, "lon": -5.86682274699996
},
{ "name": "Hospital San José", "municipio": "Palmas de Gran Canaria, Las", "provincia": "Las Palmas", "lat": 28.1430331501529, "lon": -15.432264864418
},
{ "name": "Hospital Universitario Dr. José Molina Orosa", "municipio": "Arrecife", "provincia": "Las Palmas", "lat": 28.9794000000001, "lon": -13.550974684
},
{ "name": "Hospital Perpetuo Socorro", "municipio": "Palmas de Gran Canaria, Las", "provincia": "Las Palmas", "lat": 28.13739959034, "lon": -15.4301560562063
},
{ "name": "Hospital La Paloma", "municipio": "Palmas de Gran Canaria, Las", "provincia": "Las Palmas", "lat": 28.1264701429395, "lon": -15.4322351611172
},
{ "name": "Clínica Cajal", "municipio": "Palmas de Gran Canaria, Las", "provincia": "Las Palmas", "lat": 28.1098849766865, "lon": -15.4213462821281
},
{ "name": "Hospital Universitario San Roque Las Palmas", "municipio": "Palmas de Gran Canaria, Las", "provincia": "Las Palmas", "lat": 28.099026, "lon": -15.4133799358878
},
{ "name": "Centro Sanitario Residencial Las Palmas (Cesar Las Palmas)", "municipio": "Palmas de Gran Canaria, Las", "provincia": "Las Palmas", "lat": 28.1183723438745, "lon": -15.4299178766231
},
{ "name": "Vithas Hospital Santa Catalina", "municipio": "Palmas de Gran Canaria, Las", "provincia": "Las Palmas", "lat": 28.1268076378038, "lon": -15.4298212389636
},
{ "name": "Hospital Universitario de Salud Mental Juan Carlos I", "municipio": "Palmas de Gran Canaria, Las", "provincia": "Las Palmas", "lat": 28.1017967797187, "lon": -15.4235591532375
},
{ "name": "Complejo Hospitalario Universitario Insular Materno Infantil", "municipio": "Palmas de Gran Canaria, Las", "provincia": "Las Palmas", "lat": 28.0883072873693, "lon": -15.4152568024503
},
{ "name": "Hospital Polivalente Anexo Juan Carlos I", "municipio": "Palmas de Gran Canaria, Las", "provincia": "Las Palmas", "lat": 28.1017967797187, "lon": -15.4235591532375
},
{ "name": "Hospital Universitario de Gran Canaria Dr. Negrín", "municipio": "Palmas de Gran Canaria, Las", "provincia": "Las Palmas", "lat": 28.1134454988095, "lon": -15.4471656255754
},
{ "name": "Hospiten Clínica Roca San Agustín", "municipio": "San Bartolomé de Tirajana", "provincia": "Las Palmas", "lat": 27.7728938362076, "lon": -15.5424156047426
},
{ "name": "Hospital Parque Fuerteventura", "municipio": "Puerto del Rosario", "provincia": "Las Palmas", "lat": 28.5014708715183, "lon": -13.8683968172011
},
{ "name": "Hospital General de Fuerteventura", "municipio": "Puerto del Rosario", "provincia": "Las Palmas", "lat": 28.4707210980001, "lon": -13.880215
},
{ "name": "Quinta Medica de Reposo", "municipio": "Santa Brígida", "provincia": "Las Palmas", "lat": 28.0303718470885, "lon": -15.4993898908672
},
{ "name": "Hospital Universitario San Roque Maspalomas", "municipio": "San Bartolomé de Tirajana", "provincia": "Las Palmas", "lat": 27.7498162589227, "lon": -15.6065811654315
},
{ "name": "Hospital Ciudad de Telde", "municipio": "Telde", "provincia": "Las Palmas", "lat": 28.0146231552089, "lon": -15.3848037787851
},
{ "name": "Clínica Jorgani", "municipio": "Teguise", "provincia": "Las Palmas", "lat": 29.0031142003868, "lon": -13.4836006594437
},
{ "name": "Hospiten Lanzarote", "municipio": "Tías", "provincia": "Las Palmas", "lat": 28.9756397990001, "lon": -13.6582299999998
},
{ "name": "Hospital San Roque de Guía", "municipio": "Santa María de Guía de Gran Canaria", "provincia": "Las Palmas", "lat": 28.1346807762044, "lon": -15.6283193025716
},
{ "name": "Fremap, Hospital de Vigo", "municipio": "Vigo", "provincia": "Pontevedra", "lat": 42.228756, "lon": -8.72776761740425
},
{ "name": "Concheiro Centro Medico Quirurgico", "municipio": "Vigo", "provincia": "Pontevedra", "lat": 42.228413854002, "lon": -8.71896424842737
},
{ "name": "Grupo Quironsalud Pontevedra", "municipio": "Pontevedra", "provincia": "Pontevedra", "lat": 42.42867, "lon": -8.64594012499992
},
{ "name": "Centro Medico Pintado", "municipio": "Vigo", "provincia": "Pontevedra", "lat": 42.2300818498471, "lon": -8.72895694255277
},
{ "name": "Complexo Hospitalario Universitario de Pontevedra", "municipio": "Pontevedra", "provincia": "Pontevedra", "lat": 42.43378, "lon": -8.61087
},
{ "name": "Hospital Ribera Povisa", "municipio": "Vigo", "provincia": "Pontevedra", "lat": 42.2234445539847, "lon": -8.72782332056096
},
{ "name": "Clinica Residencia El Pinar", "municipio": "Vigo", "provincia": "Pontevedra", "lat": 42.2212385206305, "lon": -8.68198025422703
},
{ "name": "Vithas Hospital Nosa Señora de Fatima", "municipio": "Vigo", "provincia": "Pontevedra", "lat": 42.2343137274224, "lon": -8.70922112848416
},
{ "name": "Hestia San Jose", "municipio": "Vigo", "provincia": "Pontevedra", "lat": 42.2232431412376, "lon": -8.73723544079257
},
{ "name": "Hospital Publico Do Salnes", "municipio": "Vilagarcía de Arousa", "provincia": "Pontevedra", "lat": 42.5744399877378, "lon": -8.72664005222418
},
{ "name": "Complexo Hospitalario Universitario de Vigo", "municipio": "Vigo", "provincia": "Pontevedra", "lat": 42.192800500834, "lon": -8.71851398857945
},
{ "name": "Hospital General de La Santísima Trinidad", "municipio": "Salamanca", "provincia": "Salamanca", "lat": 40.9678250599573, "lon": -5.66817768249746
},
{ "name": "Hospital Universitario de Salamanca (Complejo Asistencial Universitario De", "municipio": "Salamanca", "provincia": "Salamanca", "lat": 40.9641188207051, "lon": -5.67299720413757
},
{ "name": "Hospital Quirón Salud Costa Adeje", "municipio": "Adeje", "provincia": "Santa Cruz De Tenerife", "lat": 28.0742606959878, "lon": -16.7304770879635
},
{ "name": "Hospital Universitario Hospiten Sur", "municipio": "Arona", "provincia": "Santa Cruz De Tenerife", "lat": 28.0273523246346, "lon": -16.7042925798033
},
{ "name": "Hospital del Sur", "municipio": "Arona", "provincia": "Santa Cruz De Tenerife", "lat": 28.0684250000001, "lon": -16.674084093
},
{ "name": "Hospital General de La Palma", "municipio": "Breña Alta", "provincia": "Santa Cruz De Tenerife", "lat": 28.6693900010001, "lon": -17.8032920649999
},
{ "name": "Hospital Universitario Hospiten Bellevue", "municipio": "Puerto de la Cruz", "provincia": "Santa Cruz De Tenerife", "lat": 28.407317029142, "lon": -16.5445345685555
},
{ "name": "Hospital Quironsalud Vida", "municipio": "Orotava, La", "provincia": "Santa Cruz De Tenerife", "lat": 28.3860997765596, "lon": -16.5329344443419
},
{ "name": "Hospital Nuestra Señora de Guadalupe", "municipio": "San Sebastián de la Gomera", "provincia": "Santa Cruz De Tenerife", "lat": 28.1011137336565, "lon": -17.1246447426685
},
{ "name": "Hospital del Norte", "municipio": "Icod de los Vinos", "provincia": "Santa Cruz De Tenerife", "lat": 28.384083207344, "lon": -16.6850954337822
},
{ "name": "Hospital Los Montalvos (Complejo Asistencial Universitario de Salamanca)", "municipio": "Carrascal de Barregas", "provincia": "Salamanca", "lat": 40.933808158, "lon": -5.73261
},
{ "name": "Vithas Hospital Santa Cruz", "municipio": "Santa Cruz de Tenerife", "provincia": "Santa Cruz De Tenerife", "lat": 28.4715553519246, "lon": -16.2592055049916
},
{ "name": "Hospital San Juan de Dios Tenerife", "municipio": "Santa Cruz de Tenerife", "provincia": "Santa Cruz De Tenerife", "lat": 28.4620530699406, "lon": -16.2824199456114
},
{ "name": "Hospital Universitario Hospiten Rambla", "municipio": "Santa Cruz de Tenerife", "provincia": "Santa Cruz De Tenerife", "lat": 28.474914111576, "lon": -16.2514897230077
},
{ "name": "Hospital Quirón Salud Tenerife", "municipio": "Santa Cruz de Tenerife", "provincia": "Santa Cruz De Tenerife", "lat": 28.4709298986958, "lon": -16.2666026611172
},
{ "name": "Hospital Universitario de Canarias", "municipio": "San Cristóbal de La Laguna", "provincia": "Santa Cruz De Tenerife", "lat": 28.4543133140627, "lon": -16.2930490222826
},
{ "name": "Unidades Clínicas y de Rehabilitación de Salud Mental", "municipio": "Santa Cruz de Tenerife", "provincia": "Santa Cruz De Tenerife", "lat": 28.4695571415546, "lon": -16.2675815753649
},
{ "name": "Hospital de Ofra", "municipio": "Santa Cruz de Tenerife", "provincia": "Santa Cruz De Tenerife", "lat": 28.4572061786708, "lon": -16.2882144647791
},
{ "name": "Hospital Parque", "municipio": "Santa Cruz de Tenerife", "provincia": "Santa Cruz De Tenerife", "lat": 28.4704402842057, "lon": -16.2537762470137
},
{ "name": "Hospital Universitario Nuestra Señora de Candelaria", "municipio": "Santa Cruz de Tenerife", "provincia": "Santa Cruz De Tenerife", "lat": 28.4496265012408, "lon": -16.2845757352127
},
{ "name": "Hospital Insular Nuestra Señora de Los Reyes", "municipio": "Valverde", "provincia": "Santa Cruz De Tenerife", "lat": 27.8151747230443, "lon": -17.9150303049793
},
{ "name": "Hospital Comarcal de Laredo", "municipio": "Laredo", "provincia": "Cantabria", "lat": 43.4194622020169, "lon": -3.44660400174536
},
{ "name": "Centro Hospitalario Padre Menni", "municipio": "Santander", "provincia": "Cantabria", "lat": 43.4764292267586, "lon": -3.80283544102372
},
{ "name": "Hospital Mompia", "municipio": "Santa Cruz de Bezana", "provincia": "Cantabria", "lat": 43.4367913717097, "lon": -3.91971072649585
},
{ "name": "Clínica Tara", "municipio": "Tacoronte", "provincia": "Santa Cruz De Tenerife", "lat": 28.476396, "lon": -16.40297025
},
{ "name": "Hospital Mutua Montañesa", "municipio": "Santander", "provincia": "Cantabria", "lat": 43.4878785000001, "lon": -3.79215
},
{ "name": "Hospital Universitario Marques de Valdecilla", "municipio": "Santander", "provincia": "Cantabria", "lat": 43.4574563999366, "lon": -3.83007007562469
},
{ "name": "Hospital Santa Clotilde", "municipio": "Santander", "provincia": "Cantabria", "lat": 43.4678215289977, "lon": -3.79841902400602
},
{ "name": "Hospital Sierrallana", "municipio": "Torrelavega", "provincia": "Cantabria", "lat": 43.3607753790469, "lon": -4.07457423991616
},
{ "name": "Hospital Recoletas Segovia Nuestra Señora de La Misericordia", "municipio": "Segovia", "provincia": "Segovia", "lat": 40.9527476456635, "lon": -4.12380577902599
},
{ "name": "Unidad de Rehabilitación Psiquiátrica Nuestra Señora de La Fuencisla", "municipio": "Palazuelos de Eresma", "provincia": "Segovia", "lat": 40.937394863698, "lon": -4.05718818204957
},
{ "name": "Hospital General de Segovia (Complejo Asistencial de Segovia)", "municipio": "Segovia", "provincia": "Segovia", "lat": 40.943175, "lon": -4.1190602559999
},
{ "name": "Residencia de Salud Mental Nuestra Señora del Carmen", "municipio": "Bormujos", "provincia": "Sevilla", "lat": 37.3784159458167, "lon": -6.07026672213925
},
{ "name": "Hospital San Juan de Dios del Aljarafe", "municipio": "Bormujos", "provincia": "Sevilla", "lat": 37.3686843004752, "lon": -6.08297966558564
},
{ "name": "Hospital de Alta Resolución Sierra Norte", "municipio": "Constantina", "provincia": "Sevilla", "lat": 37.8627203345625, "lon": -5.61758624956337
},
{ "name": "Hospital Vithas  Sevilla", "municipio": "Castilleja de la Cuesta", "provincia": "Sevilla", "lat": 37.3887494309005, "lon": -6.06120087187992
},
{ "name": "Adinfa, Sociedad Cooperativa Andaluza", "municipio": "Coria del Río", "provincia": "Sevilla", "lat": 37.2867007790698, "lon": -6.05563841188172
},
{ "name": "Hospital de Alta Resolución de Écija", "municipio": "Écija", "provincia": "Sevilla", "lat": 37.5350813577978, "lon": -5.08722355614748
},
{ "name": "Hospital San Agustín", "municipio": "Dos Hermanas", "provincia": "Sevilla", "lat": 37.2810306263388, "lon": -5.93685264126987
},
{ "name": "Hospital El Tomillar", "municipio": "Alcalá de Guadaíra", "provincia": "Sevilla", "lat": 37.3293884033699, "lon": -5.85962339494517
},
{ "name": "Hospital de Alta Resolución de Lebrija", "municipio": "Lebrija", "provincia": "Sevilla", "lat": 36.9114011000593, "lon": -6.071652124926
},
{ "name": "Clínica de Salud Mental Miguel de Mañara", "municipio": "Dos Hermanas", "provincia": "Sevilla", "lat": 37.331495283908, "lon": -5.9195175827299
},
{ "name": "Hospital La Merced", "municipio": "Osuna", "provincia": "Sevilla", "lat": 37.2335185217843, "lon": -5.09604202553516
},
{ "name": "Hospital de Alta Resolución de Morón de La Frontera", "municipio": "Morón de la Frontera", "provincia": "Sevilla", "lat": 37.1170626697032, "lon": -5.45410771508739
},
{ "name": "Hospital Viamed Santa Ángela de La Cruz", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3274312395103, "lon": -5.96666894924812
},
{ "name": "Hospital Quironsalud Sagrado Corazón", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3592943053262, "lon": -5.9795299894684
},
{ "name": "Hospital San Juan de Dios de Sevilla", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3820447365976, "lon": -5.9690348798257
},
{ "name": "Fremap Hospital y Centro de Rehabilitación de Sevilla", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3217889603968, "lon": -5.96436799574423
},
{ "name": "Hospital Fátima", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3690481498644, "lon": -5.98769738914513
},
{ "name": "Hospital Quironsalud Infanta Luisa", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3815087069077, "lon": -6.00834475353457
},
{ "name": "Clínica Nuestra Señora de Aránzazu", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3957988207052, "lon": -5.99562467790986
},
{ "name": "Ita Clinic Bcn", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3888297404929, "lon": -5.98627724562868
},
{ "name": "Clínica Santa Isabel", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3871515506379, "lon": -5.97550891326676
},
{ "name": "Hospital Victoria Eugenia de La Cruz Roja Española", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.4006006611172, "lon": -5.98231925673718
},
{ "name": "Hospital Universitario Virgen de Valme", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3154708331335, "lon": -5.96929423337332
},
{ "name": "Hospital de La  Mujer", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3575305671673, "lon": -5.97928818196647
},
{ "name": "Hospital Infantil", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3575305671673, "lon": -5.97928818196647
},
{ "name": "Hospital de Rehabilitación y Traumatología del H.U.  Virgen del Rocío", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3575305671673, "lon": -5.97928818196647
},
{ "name": "Hospital Universitario Virgen del Rocío", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3575305671673, "lon": -5.97928818196647
},
{ "name": "Hospital Universitario Virgen Macarena", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.4064748870105, "lon": -5.98606569905888
},
{ "name": "Hospital de Emergencia Covid 19", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.347445906746, "lon": -5.97468963099425
},
{ "name": "Hospital San  Lázaro", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.4109343813001, "lon": -5.98416389408936
},
{ "name": "Hospital Psiquiátrico Penitenciario", "municipio": "Sevilla", "provincia": "Sevilla", "lat": 37.3998952250001, "lon": -5.95701499899991
},
{ "name": "Hospital de Alta Resolución de Utrera", "municipio": "Utrera", "provincia": "Sevilla", "lat": 37.1759545455703, "lon": -5.78601181786553
},
{ "name": "Unitat Polivalent En Salut Mental D'Amposta", "municipio": "Amposta", "provincia": "Tarragona", "lat": 40.7092939838999, "lon": 0.575557357377647
},
{ "name": "Hospital Latorre", "municipio": "Soria", "provincia": "Soria", "lat": 41.7618439936235, "lon": -2.48201733319866
},
{ "name": "Hospital Virgen del Mirón (Complejo Asistencial de Soria)", "municipio": "Soria", "provincia": "Soria", "lat": 41.7791568978342, "lon": -2.46736010751562
},
{ "name": "Hospital Comarcal D'Amposta", "municipio": "Amposta", "provincia": "Tarragona", "lat": 40.708914317791, "lon": 0.578116575509284
},
{ "name": "Hospital Santa Bárbara (Complejo Asistencial de Soria)", "municipio": "Soria", "provincia": "Soria", "lat": 41.7687553052961, "lon": -2.46992219217327
},
{ "name": "Hospital Comarcal Mora D'Ebre", "municipio": "Móra d'Ebre", "provincia": "Tarragona", "lat": 41.0954900207826, "lon": 0.637697125649424
},
{ "name": "Centre Mq Reus", "municipio": "Reus", "provincia": "Tarragona", "lat": 41.1602150219285, "lon": 1.10643531043348
},
{ "name": "Centre Sociosanitari Ciutat de Reus", "municipio": "Reus", "provincia": "Tarragona", "lat": 41.1533398914826, "lon": 1.11276584624034
},
{ "name": "Institut Pere Mata, S.A", "municipio": "Reus", "provincia": "Tarragona", "lat": 41.1624695172693, "lon": 1.08575291378855
},
{ "name": "Villablanca Serveis Assistencials, Sa", "municipio": "Reus", "provincia": "Tarragona", "lat": 41.1386065738338, "lon": 1.13729012102357
},
{ "name": "Hospital Universitari de Sant Joan de Reus", "municipio": "Reus", "provincia": "Tarragona", "lat": 41.144787774915, "lon": 1.12166892576039
},
{ "name": "Centre Sociosanitari I Residencia Assistida Salou", "municipio": "Salou", "provincia": "Tarragona", "lat": 41.0820902061606, "lon": 1.126905410826
},
{ "name": "Hospital de Sant Pau I Santa Tecla", "municipio": "Tarragona", "provincia": "Tarragona", "lat": 41.1164472053784, "lon": 1.25499580668247
},
{ "name": "Clinica Activa Mutua 2008", "municipio": "Tarragona", "provincia": "Tarragona", "lat": 41.1188925539847, "lon": 1.24876770690753
},
{ "name": "Residencia Santa Tecla Ponent", "municipio": "Tarragona", "provincia": "Tarragona", "lat": 41.1225480000001, "lon": 1.21317152371768
},
{ "name": "Hospital Viamed Monegal", "municipio": "Tarragona", "provincia": "Tarragona", "lat": 41.1187216475272, "lon": 1.25125304068314
},
{ "name": "Hospital Universitari Joan XXIII de Tarragona", "municipio": "Tarragona", "provincia": "Tarragona", "lat": 41.1237583688614, "lon": 1.23894564723884
},
{ "name": "Centre Sociosanitari Llevant", "municipio": "Tarragona", "provincia": "Tarragona", "lat": 41.123484, "lon": 1.26282825000004
},
{ "name": "Policlínica Comarcal del Vendrell.", "municipio": "Santa Oliva", "provincia": "Tarragona", "lat": 41.2259199047061, "lon": 1.53849399649357
},
{ "name": "Hospital de Tortosa Verge de La Cinta", "municipio": "Tortosa", "provincia": "Tarragona", "lat": 40.811500993754, "lon": 0.525147168179615
},
{ "name": "Clinica Terres de L'Ebre", "municipio": "Tortosa", "provincia": "Tarragona", "lat": 40.8140300000002, "lon": 0.515810000000158
},
{ "name": "Hospital Sociosanitari Francoli", "municipio": "Tarragona", "provincia": "Tarragona", "lat": 41.1260271438631, "lon": 1.23904002074215
},
{ "name": "Residencia Alt Camp", "municipio": "Valls", "provincia": "Tarragona", "lat": 41.293170176245, "lon": 1.2331079118776
},
{ "name": "Hospital de La Santa Creu", "municipio": "Tortosa", "provincia": "Tarragona", "lat": 40.8274285803567, "lon": 0.510461109902565
},
{ "name": "Pius Hospital de Valls", "municipio": "Valls", "provincia": "Tarragona", "lat": 41.2838019630906, "lon": 1.25160151879936
},
{ "name": "Residencia Vila-Seca", "municipio": "Vila-seca", "provincia": "Tarragona", "lat": 41.1107856494605, "lon": 1.14906277269324
},
{ "name": "Centro de Rehabilitación Psicosocial San Juan de Dios", "municipio": "Teruel", "provincia": "Teruel", "lat": 40.3452665517631, "lon": -1.11404266250219
},
{ "name": "Hospital de San José", "municipio": "Teruel", "provincia": "Teruel", "lat": 40.3467955772982, "lon": -1.116424304605
},
{ "name": "Hospital Obispo Polanco", "municipio": "Teruel", "provincia": "Teruel", "lat": 40.3338287777252, "lon": -1.10760802383203
},
{ "name": "Hospital de Alcañiz", "municipio": "Alcañiz", "provincia": "Teruel", "lat": 41.0652250010002, "lon": -0.157412041999919
},
{ "name": "Hospital Parque Marazuela", "municipio": "Talavera de la Reina", "provincia": "Toledo", "lat": 39.9618404526806, "lon": -4.82504891909514
},
{ "name": "Hospital San José Solimat", "municipio": "Toledo", "provincia": "Toledo", "lat": 39.8684685545329, "lon": -4.04162949708581
},
{ "name": "Hospital del Vendrell", "municipio": "Vendrell, El", "provincia": "Tarragona", "lat": 41.2094150734069, "lon": 1.53753550715555
},
{ "name": "Hospital General Nuestra Señora del Prado", "municipio": "Talavera de la Reina", "provincia": "Toledo", "lat": 39.9696170363208, "lon": -4.77421484119225
},
{ "name": "Hospital Quironsalud Toledo", "municipio": "Toledo", "provincia": "Toledo", "lat": 39.8823975000001, "lon": -4.04029574999998
},
{ "name": "Hospital Geriátrico Virgen del Valle", "municipio": "Toledo", "provincia": "Toledo", "lat": 39.8474598108889, "lon": -4.02494149092593
},
{ "name": "Hospital Provincial Ntra. Sra. De La Misericordia", "municipio": "Toledo", "provincia": "Toledo", "lat": 39.8613164364564, "lon": -4.01450189254456
},
{ "name": "Hospital Universitario de Toledo (Hut)", "municipio": "Toledo", "provincia": "Toledo", "lat": 39.86077228567, "lon": -3.95958954792184
},
{ "name": "Hospital Nacional de Parapléjicos", "municipio": "Toledo", "provincia": "Toledo", "lat": 39.8686168422809, "lon": -4.05258361737259
},
{ "name": "Imed Valencia", "municipio": "Burjassot", "provincia": "Valencia", "lat": 39.5026061936163, "lon": -0.406168816670345
},
{ "name": "Centro de Tratamiento de Drogodependientes El Alba", "municipio": "Toledo", "provincia": "Toledo", "lat": 39.8628794331231, "lon": -4.05291780095763
},
{ "name": "Hospital Universitario de La Ribera", "municipio": "Alzira", "provincia": "Valencia", "lat": 39.1613985595533, "lon": -0.428169397020952
},
{ "name": "Hospital Imed Gandia", "municipio": "Gandia", "provincia": "Valencia", "lat": 38.9729840605056, "lon": -0.175930826533431
},
{ "name": "Hospital Francesc de Borja de Gandia", "municipio": "Gandia", "provincia": "Valencia", "lat": 38.9636781237811, "lon": -0.171255086444717
},
{ "name": "Ita Godella", "municipio": "Godella", "provincia": "Valencia", "lat": 39.5213136289169, "lon": -0.416059370390656
},
{ "name": "Hospital Nisa Aguas Vivas", "municipio": "Carcaixent", "provincia": "Valencia", "lat": 39.0849333281266, "lon": -0.354223376975995
},
{ "name": "Hospital de Manises", "municipio": "Manises", "provincia": "Valencia", "lat": 39.4858249741763, "lon": -0.451863774366529
},
{ "name": "Hospital de Cronicos de Mislata (Antiguo Hospital Militar de Valencia)", "municipio": "Mislata", "provincia": "Valencia", "lat": 39.4793153449573, "lon": -0.424055268607333
},
{ "name": "Hospital General de Requena", "municipio": "Requena", "provincia": "Valencia", "lat": 39.4861678925877, "lon": -1.09083973747943
},
{ "name": "Hospital General de Ontinyent", "municipio": "Ontinyent", "provincia": "Valencia", "lat": 38.8199289497664, "lon": -0.603027508049991
},
{ "name": "Hospital de Lliria", "municipio": "Llíria", "provincia": "Valencia", "lat": 39.6925900000002, "lon": -0.635822785999949
},
{ "name": "Hospital Doctor Moliner", "municipio": "Serra", "provincia": "Valencia", "lat": 39.6846447729477, "lon": -0.43096794127689
},
{ "name": "Hospital Intermutual de Levante", "municipio": "San Antonio de Benagéber", "provincia": "Valencia", "lat": 39.5614995364139, "lon": -0.497492595257143
},
{ "name": "Hospital de Sagunto", "municipio": "Sagunto/Sagunt", "provincia": "Valencia", "lat": 39.6749653948514, "lon": -0.232359595572007
},
{ "name": "Fundacion Instituto Valenciano de Oncologia", "municipio": "València", "provincia": "Valencia", "lat": 39.4816274865104, "lon": -0.389779151443747
},
{ "name": "Hospital Quironsalud Valencia", "municipio": "València", "provincia": "Valencia", "lat": 39.478284, "lon": -0.364288499999986
},
{ "name": "Hospital Vithas Valencia Consuelo", "municipio": "València", "provincia": "Valencia", "lat": 39.4606890000001, "lon": -0.387036
},
{ "name": "Hospital Catolico Casa de Salud", "municipio": "València", "provincia": "Valencia", "lat": 39.469473, "lon": -0.349911
},
{ "name": "Clinica Imske", "municipio": "València", "provincia": "Valencia", "lat": 39.453212520623, "lon": -0.337515293769854
},
{ "name": "Hospital de La Malva-Rosa", "municipio": "València", "provincia": "Valencia", "lat": 39.4752510000001, "lon": -0.325597499999958
},
{ "name": "Consorcio Hospital General Universitario de Valencia", "municipio": "València", "provincia": "Valencia", "lat": 39.468618, "lon": -0.406763999999896
},
{ "name": "Hospital Universitario Dr. Peset Aleixandre", "municipio": "València", "provincia": "Valencia", "lat": 39.45321, "lon": -0.392688
},
{ "name": "Hospital 9 de Octubre", "municipio": "València", "provincia": "Valencia", "lat": 39.478275, "lon": -0.4017015
},
{ "name": "Hospital Pare Jofre", "municipio": "València", "provincia": "Valencia", "lat": 39.4532223460577, "lon": -0.393293790869734
},
{ "name": "Hospital Clinico Universitario de Valencia", "municipio": "València", "provincia": "Valencia", "lat": 39.478716, "lon": -0.362259
},
{ "name": "Hospital Universitario y Politecnico La Fe", "municipio": "València", "provincia": "Valencia", "lat": 39.4464776565924, "lon": -0.382871444525733
},
{ "name": "Centro Habilitado Ernest Lluch", "municipio": "València", "provincia": "Valencia", "lat": 39.482802, "lon": -0.3924945
},
{ "name": "Hospital Arnau de Vilanova", "municipio": "València", "provincia": "Valencia", "lat": 39.490281, "lon": -0.403101
},
{ "name": "Hospital Medina del Campo", "municipio": "Medina del Campo", "provincia": "Valladolid", "lat": 41.2961615175466, "lon": -4.91240182365283
},
{ "name": "Sanatorio Sagrado Corazón", "municipio": "Valladolid", "provincia": "Valladolid", "lat": 41.6496372012234, "lon": -4.72015610866168
},
{ "name": "Hospital Lluis Alcanyis de Xativa", "municipio": "Xàtiva", "provincia": "Valencia", "lat": 39.0164462791022, "lon": -0.535995355820376
},
{ "name": "Centro Hospitalario Benito Menni", "municipio": "Valladolid", "provincia": "Valladolid", "lat": 41.6288890426162, "lon": -4.72326343098183
},
{ "name": "Hospital Recoletas Campo Grande", "municipio": "Valladolid", "provincia": "Valladolid", "lat": 41.6437443589127, "lon": -4.72784507257757
},
{ "name": "Hospital de Valladolid Felipe Ío", "municipio": "Valladolid", "provincia": "Valladolid", "lat": 41.6552738207053, "lon": -4.72561809769741
},
{ "name": "Hospital Clínico Universitario de Valladolid", "municipio": "Valladolid", "provincia": "Valladolid", "lat": 41.6559681829016, "lon": -4.72035331888753
},
{ "name": "Hospital Universitario Rio Hortega", "municipio": "Valladolid", "provincia": "Valladolid", "lat": 41.6297039956149, "lon": -4.71103861909711
},
{ "name": "Hospital Psiquiatrico Provincial", "municipio": "Bétera", "provincia": "Valencia", "lat": 39.5980300000001, "lon": -0.457316883999965
},
{ "name": "Hospital Casaverde Valladolid", "municipio": "Valladolid", "provincia": "Valladolid", "lat": 41.652027, "lon": -4.70020630771359
},
{ "name": "Hospital Universitario Cruces", "municipio": "Barakaldo", "provincia": "Vizcaya", "lat": 43.2820865692481, "lon": -2.98294436857299
},
{ "name": "Hospital de Bermeo", "municipio": "Bermeo", "provincia": "Vizcaya", "lat": 43.4218899270749, "lon": -2.72296190519569
},
{ "name": "Hospital Cruz Roja de Bilbao (Victoria Eugenia)", "municipio": "Bilbao", "provincia": "Vizcaya", "lat": 43.2613058315254, "lon": -2.94211652775681
},
{ "name": "Sanatorio Bilbaíno", "municipio": "Bilbao", "provincia": "Vizcaya", "lat": 43.2583104862659, "lon": -2.94058618679662
},
{ "name": "Clínica Imq Zorrotzaurre", "municipio": "Bilbao", "provincia": "Vizcaya", "lat": 43.26749737997, "lon": -2.95204767707315
},
{ "name": "Clínica Guimon, S.A.", "municipio": "Bilbao", "provincia": "Vizcaya", "lat": 43.258882588955, "lon": -2.94212864392051
},
{ "name": "Clínica Ercilla Mutualia", "municipio": "Bilbao", "provincia": "Vizcaya", "lat": 43.2648351298978, "lon": -2.93107974577293
},
{ "name": "Clínica Indautxu, S.A.", "municipio": "Bilbao", "provincia": "Vizcaya", "lat": 43.2593097069076, "lon": -2.93909319372142
},
{ "name": "Clínica Virgen Blanca", "municipio": "Bilbao", "provincia": "Vizcaya", "lat": 43.2582684826591, "lon": -2.91525507842334
},
{ "name": "Hospital Intermutual de Euskadi", "municipio": "Bilbao", "provincia": "Vizcaya", "lat": 43.2685338162618, "lon": -2.92751355161863
},
{ "name": "Hospital San Eloy", "municipio": "Barakaldo", "provincia": "Vizcaya", "lat": 43.29702, "lon": -2.99340449999994
},
{ "name": "Hospital Galdakao-Usansolo", "municipio": "Galdakao", "provincia": "Vizcaya", "lat": 43.2235585634198, "lon": -2.81886539993644
},
{ "name": "Hospital Universitario Basurto", "municipio": "Bilbao", "provincia": "Vizcaya", "lat": 43.2606606039402, "lon": -2.95400223473285
},
{ "name": "Hospital Quironsalud Bizkaia", "municipio": "Erandio", "provincia": "Vizcaya", "lat": 43.3296779839541, "lon": -2.95826322716465
},
{ "name": "Hospital de Gorliz", "municipio": "Gorliz", "provincia": "Vizcaya", "lat": 43.4124618180001, "lon": -2.932555
},
{ "name": "Hospital Urduliz Ospitalea", "municipio": "Urduliz", "provincia": "Vizcaya", "lat": 43.3754754621156, "lon": -2.95943604760799
},
{ "name": "Hospital Santa Marina", "municipio": "Bilbao", "provincia": "Vizcaya", "lat": 43.2656950501869, "lon": -2.89355487685498
},
{ "name": "Hospital San Juan de Dios", "municipio": "Santurtzi", "provincia": "Vizcaya", "lat": 43.3277387599516, "lon": -3.02852458437411
},
{ "name": "Hospital de Zaldibar", "municipio": "Zaldibar", "provincia": "Vizcaya", "lat": 43.1710375586626, "lon": -2.54847029544067
},
{ "name": "Avances Médicos S.A.", "municipio": "Santurtzi", "provincia": "Vizcaya", "lat": 43.3254121283121, "lon": -3.02464672003464
},
{ "name": "Hospital Provincial de Zamora (Complejo Asistencial de Zamora)", "municipio": "Zamora", "provincia": "Zamora", "lat": 41.5117016611172, "lon": -5.72927630474925
},
{ "name": "Hospital Recoletas de Zamora", "municipio": "Zamora", "provincia": "Zamora", "lat": 41.5168182398004, "lon": -5.7463608141843
},
{ "name": "Hospital Virgen de La Concha Complejo Asistencial de Zamora", "municipio": "Zamora", "provincia": "Zamora", "lat": 41.5152629336277, "lon": -5.7293362659783
},
{ "name": "Hospital de Benavente Complejo Asistencial de Zamora", "municipio": "Benavente", "provincia": "Zamora", "lat": 42.0040993200128, "lon": -5.67785227990652
},
{ "name": "Hospital Ernest Lluch Martin", "municipio": "Calatayud", "provincia": "Zaragoza", "lat": 41.31387, "lon": -1.64144249999993
},
{ "name": "Hospital Quironsalud Cáceres", "municipio": "Cáceres", "provincia": "Cáceres", "lat": 39.4819643288996, "lon": -6.36359501610013
},
{ "name": "Hospital de Zamudio", "municipio": "Zamudio", "provincia": "Vizcaya", "lat": 43.2884450000002, "lon": -2.85509954699984
},
{ "name": "Centro Sanitario Cinco Villas", "municipio": "Ejea de los Caballeros", "provincia": "Zaragoza", "lat": 42.1262619186762, "lon": -1.12904504305703
},
{ "name": "Hospital Ciudad de Coria", "municipio": "Coria", "provincia": "Cáceres", "lat": 39.9908708285328, "lon": -6.54117484183678
},
{ "name": "Hospital Universitario de Cáceres", "municipio": "Cáceres", "provincia": "Cáceres", "lat": 39.4784887251634, "lon": -6.35153930196623
},
{ "name": "Hospital Parque San Francisco", "municipio": "Cáceres", "provincia": "Cáceres", "lat": 39.4560276177365, "lon": -6.36704547114795
},
{ "name": "Hospital San Pedro de Alcántara", "municipio": "Cáceres", "provincia": "Cáceres", "lat": 39.465120298439, "lon": -6.37228958861328
},
{ "name": "Clínica Soquimex", "municipio": "Plasencia", "provincia": "Cáceres", "lat": 40.032401720786, "lon": -6.08500303468179
},
{ "name": "Hospital Virgen del Puerto", "municipio": "Plasencia", "provincia": "Cáceres", "lat": 40.0418721781551, "lon": -6.08748570672975
},
{ "name": "Centro Sociosanitario de Plasencia", "municipio": "Plasencia", "provincia": "Cáceres", "lat": 40.0313655, "lon": -6.08750324999988
},
{ "name": "Hospital San Rafael", "municipio": "Cádiz", "provincia": "Cádiz", "lat": 36.5327970976975, "lon": -6.30252727116391
},
{ "name": "Hospital Nuestra Señora de La Salud HLA, SL", "municipio": "Cádiz", "provincia": "Cádiz", "lat": 36.5320240407986, "lon": -6.29584571940092
},
{ "name": "Hospital Punta de Europa", "municipio": "Algeciras", "provincia": "Cádiz", "lat": 36.0929653752781, "lon": -5.44687989956253
},
{ "name": "Hospital Universitario Puerta del Mar", "municipio": "Cádiz", "provincia": "Cádiz", "lat": 36.5088265562064, "lon": -6.27835312003003
},
{ "name": "Hospital Viamed Bahía de Cádiz", "municipio": "Chiclana de la Frontera", "provincia": "Cádiz", "lat": 36.420787990565, "lon": -6.14995569830916
},
{ "name": "Hospital Quirón Campo de Gibraltar", "municipio": "Barrios, Los", "provincia": "Cádiz", "lat": 36.2072159350002, "lon": -5.452615
},
{ "name": "Hospital Campo Arañuelo", "municipio": "Navalmoral de la Mata", "provincia": "Cáceres", "lat": 39.9304250010002, "lon": -5.54862461999994
},
{ "name": "Hospital Viamed Novo Sancti Petri", "municipio": "Chiclana de la Frontera", "provincia": "Cádiz", "lat": 36.3497838906215, "lon": -6.15346696240107
},
{ "name": "Clínica Los Álamos", "municipio": "Jerez de la Frontera", "provincia": "Cádiz", "lat": 36.7039582065035, "lon": -6.13072917915059
},
{ "name": "Hospital Jerez Puerta del Sur", "municipio": "Jerez de la Frontera", "provincia": "Cádiz", "lat": 36.6687163652531, "lon": -6.13589209882684
},
{ "name": "Hospital San  Juan Grande", "municipio": "Jerez de la Frontera", "provincia": "Cádiz", "lat": 36.6914694073064, "lon": -6.1487808813522
},
{ "name": "Hospital Universitario de Jerez de La Frontera", "municipio": "Jerez de la Frontera", "provincia": "Cádiz", "lat": 36.6989826901103, "lon": -6.14780466059381
},
{ "name": "Hospital San Carlos de San Fernando", "municipio": "San Fernando", "provincia": "Cádiz", "lat": 36.4779567275678, "lon": -6.19453404527007
},
{ "name": "Hospital de La Línea de La Concepción", "municipio": "Línea de la Concepción, La", "provincia": "Cádiz", "lat": 36.1705843698469, "lon": -5.3501959664311
},
{ "name": "Hospital Universitario de Puerto Real", "municipio": "Puerto Real", "provincia": "Cádiz", "lat": 36.5366811308516, "lon": -6.19880057830665
},
{ "name": "Hospital Virgen de Las Montañas", "municipio": "Villamartín", "provincia": "Cádiz", "lat": 36.8614094686708, "lon": -5.64866757866673
},
{ "name": "Hospital Virgen del Camino", "municipio": "Sanlúcar de Barrameda", "provincia": "Cádiz", "lat": 36.7575276470652, "lon": -6.37058630883143
},
{ "name": "Hospital General Santa María del Puerto", "municipio": "Puerto de Santa María, El", "provincia": "Cádiz", "lat": 36.5956534263461, "lon": -6.23263625547452
},
{ "name": "Hospital Quironsalud Vitoria", "municipio": "Vitoria-Gasteiz", "provincia": "Álava", "lat": 42.8497232267587, "lon": -2.66825566403139
},
{ "name": "Hospital de Leza", "municipio": "Laguardia", "provincia": "Álava", "lat": 42.5586417942182, "lon": -2.60471536281204
},
{ "name": "Hospital de Alta Resolución de Especialidades de La Janda", "municipio": "Vejer de la Frontera", "provincia": "Cádiz", "lat": 36.27644, "lon": -5.9979692039999
},
{ "name": "Hospital Vithas Vitoria", "municipio": "Vitoria-Gasteiz", "provincia": "Álava", "lat": 42.8496704526805, "lon": -2.67664049999996
},
{ "name": "Hospital Quironsalud  Albacete", "municipio": "Albacete", "provincia": "Albacete", "lat": 38.9854188440186, "lon": -1.84400228296494
},
{ "name": "Hospital Quironsalud Santa Cristina", "municipio": "Albacete", "provincia": "Albacete", "lat": 38.989733469329, "lon": -1.85775021288009
},
{ "name": "Hospital Universitario Araba (Sede Txagorritxu y Sede Santiago)", "municipio": "Vitoria-Gasteiz", "provincia": "Álava", "lat": 42.8554394818984, "lon": -2.68863785337851
},
{ "name": "Red de Salud Mental de Araba (Hospital Psiquiátrico de Araba)", "municipio": "Vitoria-Gasteiz", "provincia": "Álava", "lat": 42.8370248432054, "lon": -2.67559380452752
},
{ "name": "Hospital Universitario Nuestra Señora  del Perpetuo Socorro", "municipio": "Albacete", "provincia": "Albacete", "lat": 38.9900199562848, "lon": -1.87142857135058
},
{ "name": "Hospital General Universitario de Albacete", "municipio": "Albacete", "provincia": "Albacete", "lat": 38.9847833119627, "lon": -1.84784760476663
},
{ "name": "Hospital General de Almansa", "municipio": "Almansa", "provincia": "Albacete", "lat": 38.8662171252943, "lon": -1.08806982101498
},
{ "name": "Centro de Atención A La Salud Mental La Milagrosa", "municipio": "Albacete", "provincia": "Albacete", "lat": 39.0097959753904, "lon": -1.86749797146297
},
{ "name": "Hospital de Hellín", "municipio": "Hellín", "provincia": "Albacete", "lat": 38.5049971173121, "lon": -1.68875379208765
},
{ "name": "Hospital Virgen de Los Lirios", "municipio": "Alcoy/Alcoi", "provincia": "Alicante", "lat": 38.7051947357714, "lon": -0.472053463299062
},
{ "name": "Hospital Imed San Jorge", "municipio": "Alcoy/Alcoi", "provincia": "Alicante", "lat": 38.6929737352127, "lon": -0.486100179150583
},
{ "name": "Clinica Vistahermosa Grupo Hla", "municipio": "Alicante/Alacant", "provincia": "Alicante", "lat": 38.3628653644181, "lon": -0.46312437829647
},
{ "name": "Hospital General de Villarrobledo", "municipio": "Villarrobledo", "provincia": "Albacete", "lat": 39.279033, "lon": -2.60202149999992
},
{ "name": "Vithas Hospital Perpetuo Internacional", "municipio": "Alicante/Alacant", "provincia": "Alicante", "lat": 38.3528936996941, "lon": -0.476504994864115
},
{ "name": "Hospital Imed Levante", "municipio": "Benidorm", "provincia": "Alicante", "lat": 38.5411213755266, "lon": -0.105829144064728
},
{ "name": "Hospital Psiquiatrico Penitenciario de Fontcalent", "municipio": "Alicante/Alacant", "provincia": "Alicante", "lat": 38.33679, "lon": -0.600305522999918
},
{ "name": "Hospital Medimar Internacional", "municipio": "Alicante/Alacant", "provincia": "Alicante", "lat": 38.3566500910423, "lon": -0.470566109493063
},
{ "name": "Hospital Clinica Benidorm", "municipio": "Benidorm", "provincia": "Alicante", "lat": 38.5434216258585, "lon": -0.128850594927542
},
{ "name": "Hospital General Universitario Dr. Balmis", "municipio": "Alicante/Alacant", "provincia": "Alicante", "lat": 38.3628606908384, "lon": -0.487352931034081
},
{ "name": "Hospital Internacional Hcb Denia", "municipio": "Dénia", "provincia": "Alicante", "lat": 38.8409864317517, "lon": 0.099708160577336
},
{ "name": "Hospital de Denia", "municipio": "Dénia", "provincia": "Alicante", "lat": 38.83605624226, "lon": 0.060366012090753
},
{ "name": "Hospital San Carlos de Denia Grupo Hla", "municipio": "Dénia", "provincia": "Alicante", "lat": 38.8373073664249, "lon": 0.09340853953546
},
{ "name": "Hospital La Pedrera", "municipio": "Dénia", "provincia": "Alicante", "lat": 38.8369696234948, "lon": 0.089398287737765
},
{ "name": "Hospital Imed Elche", "municipio": "Elche/Elx", "provincia": "Alicante", "lat": 38.2867259576156, "lon": -0.620308622914877
},
{ "name": "Hospital General Universitario de Elche", "municipio": "Elche/Elx", "provincia": "Alicante", "lat": 38.2597232956986, "lon": -0.688526031599338
},
{ "name": "Hospital General Universitario de Elda-Virgen de La Salud", "municipio": "Elda", "provincia": "Alicante", "lat": 38.4954859906996, "lon": -0.804628513950547
},
{ "name": "Centro de Rehabilitacion Neurologica Casaverde", "municipio": "Mutxamel", "provincia": "Alicante", "lat": 38.4206008148768, "lon": -0.469906658895468
},
{ "name": "Hospital Universitario Vinalopo", "municipio": "Elche/Elx", "provincia": "Alicante", "lat": 38.2544512275953, "lon": -0.715235541779634
},
{ "name": "Hospital Vega Baja de Orihuela", "municipio": "Orihuela", "provincia": "Alicante", "lat": 38.0900779007205, "lon": -0.855018376296584
},
{ "name": "Hospital Quironsalud Torrevieja", "municipio": "Torrevieja", "provincia": "Alicante", "lat": 38.0072523369018, "lon": -0.673128421127217
},
{ "name": "Hospital Sant Vicent del Raspeig", "municipio": "San Vicente del Raspeig/Sant Vicent del Raspeig", "provincia": "Alicante", "lat": 38.4041979890093, "lon": -0.529883108025615
},
{ "name": "Hospital Universitario San Juan de Alicante", "municipio": "Sant Joan d'Alacant", "provincia": "Alicante", "lat": 38.4062750000001, "lon": -0.430933220999862
},
{ "name": "Hospital Marina Baixa de La Vila Joiosa", "municipio": "Villajoyosa/Vila Joiosa, la", "provincia": "Alicante", "lat": 38.5241158221018, "lon": -0.197955229548199
},
{ "name": "Hospital Mediterráneo", "municipio": "Almería", "provincia": "Almería", "lat": 36.8474405867332, "lon": -2.4678866158751
},
{ "name": "Hospital Virgen del Mar", "municipio": "Almería", "provincia": "Almería", "lat": 36.847089523519, "lon": -2.43819673141775
},
{ "name": "Hospital de Alta Resolución El Toyo", "municipio": "Almería", "provincia": "Almería", "lat": 36.850440104376, "lon": -2.3103554176538
},
{ "name": "Hospital Universitario Torrecardenas", "municipio": "Almería", "provincia": "Almería", "lat": 36.8625072632913, "lon": -2.44674466269555
},
{ "name": "Hospital Materno Infantil", "municipio": "Almería", "provincia": "Almería", "lat": 36.8619796232434, "lon": -2.44110346707674
},
{ "name": "Hospital La Inmaculada", "municipio": "Huércal-Overa", "provincia": "Almería", "lat": 37.4036725446779, "lon": -1.94261517765023
},
{ "name": "Hospital Universitario de Torrevieja", "municipio": "Torrevieja", "provincia": "Alicante", "lat": 37.9874450000002, "lon": -0.749486190999903
},
{ "name": "Hospital de Salud Mental Casta Salud Arévalo", "municipio": "Arévalo", "provincia": "Ávila", "lat": 41.0522448215133, "lon": -4.71973298121583
},
{ "name": "Hospital Santa Teresa", "municipio": "Ávila", "provincia": "Ávila", "lat": 40.6593821410063, "lon": -4.6860301773616
},
{ "name": "Hospital Provincial de Ávila (Complejo Asistencial de Ávila)", "municipio": "Ávila", "provincia": "Ávila", "lat": 40.6509534167203, "lon": -4.69195451026235
},
{ "name": "Sanatorio San Francisco de Borja Fontilles", "municipio": "Vall de Laguar, la", "provincia": "Alicante", "lat": 38.771915, "lon": -0.135746810999933
},
{ "name": "Hospital Ribera Almendralejo", "municipio": "Almendralejo", "provincia": "Badajoz", "lat": 38.6813461013042, "lon": -6.40074258964739
},
{ "name": "Hospital Ribera Badajoz", "municipio": "Badajoz", "provincia": "Badajoz", "lat": 38.8853382633269, "lon": -6.99812059996162
},
{ "name": "Hospital Tierra de Barros", "municipio": "Almendralejo", "provincia": "Badajoz", "lat": 38.7320602327446, "lon": -6.39239969250173
},
{ "name": "Hospital de Poniente", "municipio": "Ejido, El", "provincia": "Almería", "lat": 36.7734170817653, "lon": -2.81704358723965
},
{ "name": "Hospital Materno-Infantil", "municipio": "Badajoz", "provincia": "Badajoz", "lat": 38.8658264945215, "lon": -6.97108071849232
},
{ "name": "Hospital Universitario de Badajoz", "municipio": "Badajoz", "provincia": "Badajoz", "lat": 38.8818558978033, "lon": -7.0145990510984
},
{ "name": "Hospital Quironsalud Clideba", "municipio": "Badajoz", "provincia": "Badajoz", "lat": 38.8712421618097, "lon": -6.99053411004678
},
{ "name": "Hospital Parque Vegas Altas", "municipio": "Don Benito", "provincia": "Badajoz", "lat": 38.9677186448529, "lon": -5.85571672118346
},
{ "name": "Hospital Perpetuo Socorro", "municipio": "Badajoz", "provincia": "Badajoz", "lat": 38.8628865, "lon": -6.97106924999997
},
{ "name": "Hospital General de Llerena", "municipio": "Llerena", "provincia": "Badajoz", "lat": 38.2450755739799, "lon": -6.01544381083744
},
{ "name": "Hospital Nuestra Señora de Sonsoles (Complejo Asistencial de Ávila)", "municipio": "Ávila", "provincia": "Ávila", "lat": 40.6703933594857, "lon": -4.65235760279444
},
{ "name": "Casaverde Centro de Rehabilitación Neurológico de Extremadura S.L.", "municipio": "Mérida", "provincia": "Badajoz", "lat": 38.9069769994805, "lon": -6.36920044682336
},
{ "name": "Hospital de Mérida", "municipio": "Mérida", "provincia": "Badajoz", "lat": 38.9119814526805, "lon": -6.36343370774421
},
{ "name": "Hospital Santa Justa", "municipio": "Villanueva de la Serena", "provincia": "Badajoz", "lat": 38.9733790212463, "lon": -5.79535546288571
},
{ "name": "Centro Sociosanitario de Mérida", "municipio": "Mérida", "provincia": "Badajoz", "lat": 38.9227238286291, "lon": -6.32128620816712
},
{ "name": "Hospital Siberia-Serena", "municipio": "Talarrubias", "provincia": "Badajoz", "lat": 39.0261452923363, "lon": -5.23180438525623
},
{ "name": "Hospital Don Benito-Villanueva de La Serena", "municipio": "Don Benito", "provincia": "Badajoz", "lat": 38.969667, "lon": -5.80166298810224
},
{ "name": "Clinica Juaneda Menorca", "municipio": "Ciutadella de Menorca", "provincia": "Illes Balears", "lat": 40.0050265430949, "lon": 3.84159764821459
},
{ "name": "Hospital de Zafra", "municipio": "Zafra", "provincia": "Badajoz", "lat": 38.4264654954919, "lon": -6.41160962571718
},
{ "name": "Policlinica Nuestra Sra. del Rosario", "municipio": "Eivissa", "provincia": "Illes Balears", "lat": 38.9071688945963, "lon": 1.42804853201841
},
{ "name": "Hospital Can Misses", "municipio": "Eivissa", "provincia": "Illes Balears", "lat": 38.9147693084875, "lon": 1.42026269187335
},
{ "name": "Hospital de Formentera", "municipio": "Formentera", "provincia": "Illes Balears", "lat": 38.7072063497649, "lon": 1.43434348327162
},
{ "name": "Hospital Sant Joan de Deu Inca", "municipio": "Inca", "provincia": "Illes Balears", "lat": 39.7212511013042, "lon": 2.91834873258705
},
{ "name": "Hospital Quironsalud Son Veri", "municipio": "Llucmajor", "provincia": "Illes Balears", "lat": 39.4913902404018, "lon": 2.74021694270527
},
{ "name": "Hospital de Llevant", "municipio": "Manacor", "provincia": "Illes Balears", "lat": 39.5442, "lon": 3.328623
},
{ "name": "Hospital Comarcal D´Inca", "municipio": "Inca", "provincia": "Illes Balears", "lat": 39.6919885077669, "lon": 2.92998332160693
},
{ "name": "Hospital  de Manacor", "municipio": "Manacor", "provincia": "Illes Balears", "lat": 39.5796315567391, "lon": 3.20804553524647
},
{ "name": "Clínica Juaneda Mahon", "municipio": "Maó-Mahón", "provincia": "Illes Balears", "lat": 39.8864386100468, "lon": 4.25572030252761
},
{ "name": "Hospital Joan March", "municipio": "Bunyola", "provincia": "Illes Balears", "lat": 39.682285, "lon": 2.7196990600001
},
{ "name": "Hospital Mateu Orfila", "municipio": "Maó-Mahón", "provincia": "Illes Balears", "lat": 39.8745868326045, "lon": 4.25331998016895
},
{ "name": "Clinica Luz de Palma", "municipio": "Palma", "provincia": "Illes Balears", "lat": 39.5671275148595, "lon": 2.6242688608113
},
{ "name": "Mutua Balear", "municipio": "Palma", "provincia": "Illes Balears", "lat": 39.5751854382538, "lon": 2.64645796280803
},
{ "name": "Hospital de La Creu Roja Espanyola", "municipio": "Palma", "provincia": "Illes Balears", "lat": 39.5838547749149, "lon": 2.653127732587
},
{ "name": "Hospital Juaneda Muro", "municipio": "Muro", "provincia": "Illes Balears", "lat": 39.8136420000001, "lon": 3.1081860000001
},
{ "name": "Hospital Sant Joan de Deu", "municipio": "Palma", "provincia": "Illes Balears", "lat": 39.5471126158752, "lon": 2.69857694685214
},
{ "name": "Clinica Juaneda", "municipio": "Palma", "provincia": "Illes Balears", "lat": 39.5763608134918, "lon": 2.62795231320348
},
{ "name": "Hospital General de Mallorca", "municipio": "Palma", "provincia": "Illes Balears", "lat": 39.5742630761524, "lon": 2.64708510168612
},
{ "name": "Clínica Rotger", "municipio": "Palma", "provincia": "Illes Balears", "lat": 39.5757506894225, "lon": 2.64690199056497
},
{ "name": "Hospital Quironsalud Palmaplanas", "municipio": "Palma", "provincia": "Illes Balears", "lat": 39.5977609278378, "lon": 2.64240311102782
},
{ "name": "Hospital Universitari Son Espases", "municipio": "Palma", "provincia": "Illes Balears", "lat": 39.616492289871, "lon": 2.6460169352867
},
{ "name": "Juaneda Miramar", "municipio": "Palma", "provincia": "Illes Balears", "lat": 39.5836184907092, "lon": 2.63042912476203
},
{ "name": "Hospital Psiquiatric", "municipio": "Palma", "provincia": "Illes Balears", "lat": 39.5955697574296, "lon": 2.62975852498698
},
{ "name": "Hospital Son Llatzer", "municipio": "Palma", "provincia": "Illes Balears", "lat": 39.5765306809724, "lon": 2.72816034112242
},
{ "name": "Centre Sociosanitari Can Torras", "municipio": "Alella", "provincia": "Barcelona", "lat": 41.4849280119452, "lon": 2.30346338980911
},
{ "name": "Ita Maresme", "municipio": "Argentona", "provincia": "Barcelona", "lat": 41.5489737835133, "lon": 2.39601855107048
},
{ "name": "Centre D'Hospitalitzacio I Hospital de Dia Trastorns de La Conducta", "municipio": "Argentona", "provincia": "Barcelona", "lat": 41.5472760000001, "lon": 2.40116753663125
},
{ "name": "Institut Catala D'Oncologia - Hospital Germans Trias I Pujol", "municipio": "Badalona", "provincia": "Barcelona", "lat": 41.4800211616126, "lon": 2.22776351740214
},
{ "name": "Institut Guttmann", "municipio": "Badalona", "provincia": "Barcelona", "lat": 41.480014224221, "lon": 2.239542
},
{ "name": "Hospital Municipal de Badalona", "municipio": "Badalona", "provincia": "Barcelona", "lat": 41.4506260161002, "lon": 2.24589307715388
},
{ "name": "Centre Sociosanitari El Carme", "municipio": "Badalona", "provincia": "Barcelona", "lat": 41.4585969743833, "lon": 2.23078958541464
},
{ "name": "Hospital Universitari Germans Trias I Pujol de Badalona", "municipio": "Badalona", "provincia": "Barcelona", "lat": 41.4800211616126, "lon": 2.22776351740214
},
{ "name": "Centre Polivalent Can Fosc", "municipio": "Ametlla del Vallès, L'", "provincia": "Barcelona", "lat": 41.6622619973185, "lon": 2.27335309555474
},
{ "name": "Clínica Mc Copernic", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4011298301402, "lon": 2.14118014071784
},
{ "name": "Hospital Egarsat Sant Honorat", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4121013222344, "lon": 2.13570512268456
},
{ "name": "Clinica Mc Londres", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.3892987907267, "lon": 2.14527532889963
},
{ "name": "Fremap, Hospital de Barcelona", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4014060743841, "lon": 2.15047329586241
},
{ "name": "Comunitat Terapeutica Arenys de Munt", "municipio": "Arenys de Munt", "provincia": "Barcelona", "lat": 41.6110250000002, "lon": 2.52634938000011
},
{ "name": "Clínica Planas", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.3993151829015, "lon": 2.11561677768486
},
{ "name": "Serveis Clinics, S.A.", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4124709825148, "lon": 2.13609460130425
},
{ "name": "Nou Hospital Evangelic", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4110264665589, "lon": 2.15893812600274
},
{ "name": "Hospital Sociosanitari Mutuam Guell", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4113296269836, "lon": 2.15676716166553
},
{ "name": "Hospital El Pilar", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4004919511513, "lon": 2.14853379586253
},
{ "name": "Hestia Palau.", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4100570854926, "lon": 2.1725827081483
},
{ "name": "Hospital Sanitas Cima", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.3910199170177, "lon": 2.12366368942253
},
{ "name": "Ita Maresme", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.397062112961, "lon": 2.1488633644181
},
{ "name": "Clinica Creu Blanca", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.398114799325, "lon": 2.11799455897636
},
{ "name": "Unitat Polivalent Salut Mental Barcelona-Nord", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4252529098044, "lon": 2.14074683611284
},
{ "name": "Unitat Terapeutica-Educativa Acompanya'M", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4110980447226, "lon": 2.13081649855775
},
{ "name": "Clinica Sant Antoni", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.3560858046051, "lon": 2.14326152415038
},
{ "name": "Hestia Gracia", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4102506019968, "lon": 2.1621367826765
},
{ "name": "Hospital Sant Rafael", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.425661242022, "lon": 2.14244664778698
},
{ "name": "Centre Sociosanitari Sant Jordi de La Vall D'Hebron", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4306269578165, "lon": 2.14479691075667
},
{ "name": "Clínica Tres Torres", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.399199785735, "lon": 2.12880083971964
},
{ "name": "Centre Sociosanitari Blauclinic Dolors Aleu", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4063868148768, "lon": 2.14811239355998
},
{ "name": "Centro Residencial Domusvi La Salut Josep Servat.", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4137188287553, "lon": 2.15716762516593
},
{ "name": "Fundacio Puigvert - Iuna", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4124119322811, "lon": 2.17277744838128
},
{ "name": "Parc Sanitari Sant Joan de Deu - Numancia", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.381379504559, "lon": 2.14125100135641
},
{ "name": "Centre D'Oftalmologia Barraquer", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.3969703003059, "lon": 2.14584525229395
},
{ "name": "Centre Collserola Mutual", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4350104812741, "lon": 2.14706349151726
},
{ "name": "Clinica Lluria", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.3924929000809, "lon": 2.15987221925684
},
{ "name": "Centro Medico Teknon,  Grupo Quironsalud", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.405474179295, "lon": 2.12841308534831
},
{ "name": "Hospital  de  Barcelona", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.3898180446938, "lon": 2.13158525062045
},
{ "name": "Hm Nou  Delfos", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4137457135727, "lon": 2.14299565860711
},
{ "name": "Hospital Universitari Sagrat Cor", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.3887330999192, "lon": 2.14536867138889
},
{ "name": "Centre Sociosanitari del Centre Integral de Salut Cotxeres", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4263157274511, "lon": 2.17602270734028
},
{ "name": "Centre Integral de Serveis En Salut Mental Comunitaria", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4062084074385, "lon": 2.15577737607481
},
{ "name": "Hospital Universitari Quirón Dexeus", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.38528138551, "lon": 2.12607057077736
},
{ "name": "Clinica Galatea", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4107682012233, "lon": 2.11338861172021
},
{ "name": "Hospital Mare de Deu de La Mercé", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4375771895666, "lon": 2.1615937960068
},
{ "name": "Hospital de La Santa Creu I Sant Pau", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4151418562238, "lon": 2.17588392685684
},
{ "name": "Centre Hospitalari Policlínica Barcelona", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4032525517629, "lon": 2.14962291104513
},
{ "name": "Clínica Corachan", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.3934886100467, "lon": 2.13072596502968
},
{ "name": "Centre Sociosanitari Isabel Roig", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4431710721623, "lon": 2.19291345100714
},
{ "name": "Lepant Residencial Qgg, Sl", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4113749000809, "lon": 2.16746380307586
},
{ "name": "Eatica", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4037729278377, "lon": 2.122421537192
},
{ "name": "Clínica Nostra Senyora del Remei", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4095410058284, "lon": 2.1592950714699
},
{ "name": "Clínica Sagrada Familia", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4006566122684, "lon": 2.13479519095159
},
{ "name": "Hospital Quironsalud Barcelona", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4148042769924, "lon": 2.13835566541633
},
{ "name": "Centre Forum", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4129882681055, "lon": 2.21813044408213
},
{ "name": "Clínica Coroleu - SSR Hestia.", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4329353688615, "lon": 2.18699295920135
},
{ "name": "Ronda de Dalt, Centre Sociosanitari", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4315359941144, "lon": 2.14701121008153
},
{ "name": "Hospital Clinic de Barcelona", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.3890930161002, "lon": 2.15169724799478
},
{ "name": "Hospital Clinic de Barcelona, Seu Plato", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4008959139594, "lon": 2.14256009547591
},
{ "name": "Hospital Sociosanitari Pere Virgili", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4158377163427, "lon": 2.14208109059979
},
{ "name": "Hospital Clinic de Barcelona, Seu Sabino de Arana", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.3858867324428, "lon": 2.12431363835202
},
{ "name": "Hospital Dos de Maig", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4107367069076, "lon": 2.17710330598999
},
{ "name": "Hospital del Mar.", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.3833545364995, "lon": 2.19476322355598
},
{ "name": "Hospital Comarcal de Sant Bernabé", "municipio": "Berga", "provincia": "Barcelona", "lat": 42.1054238345836, "lon": 1.8508987302211
},
{ "name": "Hospital Universitari Vall D'Hebron", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4279632930925, "lon": 2.14357766221383
},
{ "name": "Residencia Santa Susanna", "municipio": "Caldes de Montbui", "provincia": "Barcelona", "lat": 41.6307869999999, "lon": 2.16401400000012
},
{ "name": "Hospital de L'Esperança.", "municipio": "Barcelona", "provincia": "Barcelona", "lat": 41.4109749394945, "lon": 2.15435303427779
},
{ "name": "Clínica Diagonal", "municipio": "Esplugues de Llobregat", "provincia": "Barcelona", "lat": 41.3784857841189, "lon": 2.09715845302622
},
{ "name": "Hospital Comarcal Sant Jaume de Calella", "municipio": "Calella", "provincia": "Barcelona", "lat": 41.6147379628653, "lon": 2.65736348049569
},
{ "name": "Centre Sociosanitari Sarquavitae Sant Jordi", "municipio": "Cornellà de Llobregat", "provincia": "Barcelona", "lat": 41.3592056605689, "lon": 2.06357118555587
},
{ "name": "Centre Sociosanitari D'Esplugues", "municipio": "Esplugues de Llobregat", "provincia": "Barcelona", "lat": 41.3827300543874, "lon": 2.08488286089232
},
{ "name": "Clinica Nostra Senyora de Guadalupe", "municipio": "Esplugues de Llobregat", "provincia": "Barcelona", "lat": 41.3730633420798, "lon": 2.08363667650588
},
{ "name": "Hospital General de Granollers.", "municipio": "Granollers", "provincia": "Barcelona", "lat": 41.6136992956987, "lon": 2.29051813541196
},
{ "name": "Hospital de Sant Joan de Deu.", "municipio": "Esplugues de Llobregat", "provincia": "Barcelona", "lat": 41.3836631200293, "lon": 2.10139211850912
},
{ "name": "Mutua de Granollers, Mutua de Previsio Social A Prima Fixa", "municipio": "Granollers", "provincia": "Barcelona", "lat": 41.6067947662209, "lon": 2.28957921875519
},
{ "name": "Benito Menni Complex Assistencial En Salut Mental", "municipio": "Granollers", "provincia": "Barcelona", "lat": 41.6118643544195, "lon": 2.29658427571673
},
{ "name": "Prytanis Hospitalet Centre Sociosanitari", "municipio": "Hospitalet de Llobregat, L'", "provincia": "Barcelona", "lat": 41.3642632003868, "lon": 2.13003411336501
},
{ "name": "Unitat Polivalent Benito Menni En Salut Mental de L'Hospitalet-El Prat de Llobregat", "municipio": "Hospitalet de Llobregat, L'", "provincia": "Barcelona", "lat": 41.3693772434071, "lon": 2.1053167908708
},
{ "name": "Hospital General de L'Hospitalet", "municipio": "Hospitalet de Llobregat, L'", "provincia": "Barcelona", "lat": 41.3744617091292, "lon": 2.10651489482944
},
{ "name": "Centre Sociosanitari de L'Hospitalet - Consorci Sanitari Integral", "municipio": "Hospitalet de Llobregat, L'", "provincia": "Barcelona", "lat": 41.3737826647239, "lon": 2.10633189953268
},
{ "name": "Institut Catala D'Oncologia - Hospital Duran I Reynals", "municipio": "Hospitalet de Llobregat, L'", "provincia": "Barcelona", "lat": 41.3588384999999, "lon": 2.12694525000012
},
{ "name": "Hestia Duran I Reynals", "municipio": "Hospitalet de Llobregat, L'", "provincia": "Barcelona", "lat": 41.3588384999999, "lon": 2.12694525000012
},
{ "name": "Hospital D'Igualada", "municipio": "Igualada", "provincia": "Barcelona", "lat": 41.5880526114319, "lon": 1.6197012557563
},
{ "name": "Fundacio Sanitaria Sant Josep", "municipio": "Igualada", "provincia": "Barcelona", "lat": 41.5826239139593, "lon": 1.61911729808418
},
{ "name": "Hospital  de  Sant  Jaume", "municipio": "Manlleu", "provincia": "Barcelona", "lat": 42.0040602690138, "lon": 2.29748438749721
},
{ "name": "Clinica Sant Josep", "municipio": "Manresa", "provincia": "Barcelona", "lat": 41.7228409067459, "lon": 1.83207284110449
},
{ "name": "Hospital de Sant Andreu", "municipio": "Manresa", "provincia": "Barcelona", "lat": 41.7256973464165, "lon": 1.82994254310427
},
{ "name": "Hospital de Sant Joan de Deu (Manresa)", "municipio": "Manresa", "provincia": "Barcelona", "lat": 41.7333610029225, "lon": 1.8449382678956
},
{ "name": "Fundacio Hospital Sant Joan de Deu", "municipio": "Martorell", "provincia": "Barcelona", "lat": 41.4713032567659, "lon": 1.92048575116871
},
{ "name": "Centre Geriatric del Maresme", "municipio": "Mataró", "provincia": "Barcelona", "lat": 41.5358854052168, "lon": 2.44422911518274
},
{ "name": "Cqm Clinic Maresme, Sl", "municipio": "Mataró", "provincia": "Barcelona", "lat": 41.5358854052168, "lon": 2.44422911518274
},
{ "name": "Hospital Universitari de Bellvitge", "municipio": "Hospitalet de Llobregat, L'", "provincia": "Barcelona", "lat": 41.346887798942, "lon": 2.10067916754832
},
{ "name": "Antic Hospital de Sant Jaume I Santa Magdalena", "municipio": "Mataró", "provincia": "Barcelona", "lat": 41.5396972142651, "lon": 2.44885690161004
},
{ "name": "Germanes Hospitalaries. Hospital Sagrat Cor", "municipio": "Martorell", "provincia": "Barcelona", "lat": 41.4907372294606, "lon": 1.91286073791787
},
{ "name": "Hospital de Mataro", "municipio": "Mataró", "provincia": "Barcelona", "lat": 41.5551663491545, "lon": 2.42939836164817
},
{ "name": "Centre Medic Molins, Sl", "municipio": "Molins de Rei", "provincia": "Barcelona", "lat": 41.4180403796815, "lon": 2.01093283291027
},
{ "name": "Hospital Sociosanitari de Mollet", "municipio": "Mollet del Vallès", "provincia": "Barcelona", "lat": 41.5411360721623, "lon": 2.21139796280795
},
{ "name": "Hospital de Mollet", "municipio": "Mollet del Vallès", "provincia": "Barcelona", "lat": 41.5422767776848, "lon": 2.20170716264653
},
{ "name": "Residencia Puig-Reig", "municipio": "Puig-reig", "provincia": "Barcelona", "lat": 41.9781950568988, "lon": 1.87952564042945
},
{ "name": "Hospital Quiron Salud del Valles - Clinica del Valles", "municipio": "Sabadell", "provincia": "Barcelona", "lat": 41.5320241104548, "lon": 2.11741681618798
},
{ "name": "Sar Mont Marti", "municipio": "Puig-reig", "provincia": "Barcelona", "lat": 41.9775704533935, "lon": 1.8734421911895
},
{ "name": "Hospital de Sabadell", "municipio": "Sabadell", "provincia": "Barcelona", "lat": 41.5645740000001, "lon": 2.134296
},
{ "name": "Prytanis Sant Boi Centre Sociosanitari", "municipio": "Sant Boi de Llobregat", "provincia": "Barcelona", "lat": 41.3496770626986, "lon": 2.0394361852388
},
{ "name": "Parc Sanitari Sant Joan de Deu - Recinte Sant Boi.", "municipio": "Sant Boi de Llobregat", "provincia": "Barcelona", "lat": 41.3509946137531, "lon": 2.03742557789866
},
{ "name": "Residencia L'Estada", "municipio": "Sant Andreu de Llavaneres", "provincia": "Barcelona", "lat": 41.5683683007613, "lon": 2.49290815054343
},
{ "name": "Benito Menni, Complex Assistencial En Salut Mental", "municipio": "Sant Boi de Llobregat", "provincia": "Barcelona", "lat": 41.34991518873, "lon": 2.03829569302917
},
{ "name": "Centre Sociosanitari Verge del Puig", "municipio": "Sant Celoni", "provincia": "Barcelona", "lat": 41.6894004168735, "lon": 2.48852407146978
},
{ "name": "Ivan Mañero Clinic", "municipio": "Sant Cugat del Vallès", "provincia": "Barcelona", "lat": 41.4830558639226, "lon": 2.08385740549301
},
{ "name": "Centre de Prevencio I Rehabilitacio Asepeyo", "municipio": "Sant Cugat del Vallès", "provincia": "Barcelona", "lat": 41.4917261988699, "lon": 2.07633564276671
},
{ "name": "Hospital de Sant Celoni.", "municipio": "Sant Celoni", "provincia": "Barcelona", "lat": 41.6876664791931, "lon": 2.48631639877607
},
{ "name": "Centre La Creueta", "municipio": "Sabadell", "provincia": "Barcelona", "lat": 41.551435, "lon": 2.12752207900013
},
{ "name": "Hospital Universitari General de Catalunya", "municipio": "Sant Cugat del Vallès", "provincia": "Barcelona", "lat": 41.4759325777902, "lon": 2.04318640198255
},
{ "name": "Hospital de Sant Joan Despi Moises Broggi", "municipio": "Sant Joan Despí", "provincia": "Barcelona", "lat": 41.3703582012234, "lon": 2.01943691548848
},
{ "name": "Parc Sanitari Sant Joan de Deu-Serveis Sanitaris Centre Penitenciari Brians-2", "municipio": "Sant Esteve Sesrovires", "provincia": "Barcelona", "lat": 41.5008260840975, "lon": 1.82232671024337
},
{ "name": "Parc Sanitari Sant Joan de Deu - Brians 1.", "municipio": "Sant Esteve Sesrovires", "provincia": "Barcelona", "lat": 41.5008260840975, "lon": 1.82232671024337
},
{ "name": "Fundacio Hospital de L'Esperit Sant", "municipio": "Santa Coloma de Gramenet", "provincia": "Barcelona", "lat": 41.4392466183813, "lon": 2.21076571588509
},
{ "name": "Hospital Universitari Mutua de Terrassa", "municipio": "Terrassa", "provincia": "Barcelona", "lat": 41.5635105220729, "lon": 2.01660202553535
},
{ "name": "Aptima Centre Clinic - Mutua de Terrassa", "municipio": "Terrassa", "provincia": "Barcelona", "lat": 41.5635105220729, "lon": 2.01660202553535
},
{ "name": "Centres Assistencials Dr. Emili Mira I Lopez (Recinte Torribera).", "municipio": "Santa Coloma de Gramenet", "provincia": "Barcelona", "lat": 41.4587900430205, "lon": 2.2123000582838
},
{ "name": "Hospital General Penitenciari", "municipio": "Terrassa", "provincia": "Barcelona", "lat": 41.5591165718669, "lon": 2.05483701345298
},
{ "name": "Hospital de Terrassa.", "municipio": "Terrassa", "provincia": "Barcelona", "lat": 41.5591165718669, "lon": 2.05483701345298
},
{ "name": "Hospital de Sant Llatzer", "municipio": "Terrassa", "provincia": "Barcelona", "lat": 41.5629686056035, "lon": 2.01710412392521
},
{ "name": "Hospital de La Santa Creu", "municipio": "Vic", "provincia": "Barcelona", "lat": 41.9281621415259, "lon": 2.25225342740498
},
{ "name": "Clinica Sant Josep", "municipio": "Vic", "provincia": "Barcelona", "lat": 41.9295067345993, "lon": 2.26111548273707
},
{ "name": "Centre Social I Sanitari Frederica Montseny", "municipio": "Viladecans", "provincia": "Barcelona", "lat": 41.3216555975533, "lon": 2.0179969936234
},
{ "name": "Hospital  General  de  Vic", "municipio": "Vic", "provincia": "Barcelona", "lat": 41.9361909353395, "lon": 2.25978074770632
},
{ "name": "Hospital de Viladecans", "municipio": "Viladecans", "provincia": "Barcelona", "lat": 41.3113759758795, "lon": 2.01429013436916
},
{ "name": "Centre Sociosanitari Ricard Fortuny", "municipio": "Vilafranca del Penedès", "provincia": "Barcelona", "lat": 41.339463830977, "lon": 1.70479416596464
},
{ "name": "Hospital Comarcal de L'Alt Penedes.", "municipio": "Vilafranca del Penedès", "provincia": "Barcelona", "lat": 41.3531966288817, "lon": 1.70325181913449
},
{ "name": "Casal de Curacio", "municipio": "Vilassar de Mar", "provincia": "Barcelona", "lat": 41.5016960815975, "lon": 2.38739236525487
},
{ "name": "Hospital Sant Antoni Abat - Consorci Sanitari del Garraf.", "municipio": "Vilanova i la Geltrú", "provincia": "Barcelona", "lat": 41.2287203505396, "lon": 1.72287878559069
},
{ "name": "Hospital Santos Reyes", "municipio": "Aranda de Duero", "provincia": "Burgos", "lat": 41.6692634454672, "lon": -3.69085178864907
},
{ "name": "Hospital Residencia Sant Camil - Consorci Sanitari del Garraf.", "municipio": "Sant Pere de Ribes", "provincia": "Barcelona", "lat": 41.2632150000001, "lon": 1.77460826500004
},
{ "name": "Hospital San Juan de Dios Burgos", "municipio": "Burgos", "provincia": "Burgos", "lat": 42.339375156818, "lon": -3.7041359819666
},
{ "name": "Hospital Universitario de Burgos (Complejo Asistencial Univer. de Burgos)", "municipio": "Burgos", "provincia": "Burgos", "lat": 42.359328921717, "lon": -3.68756502666741
},
{ "name": "Hospital Recoletas de Burgos", "municipio": "Burgos", "provincia": "Burgos", "lat": 42.3443693657897, "lon": -3.68361264246312
},
{ "name": "Hospital Santiago Apóstol", "municipio": "Miranda de Ebro", "provincia": "Burgos", "lat": 42.6813599632185, "lon": -2.96244427934857
},
{ "name": "Hospital Fuente Bermeja (Complejo Asistencial Universitario de Burgos)", "municipio": "Burgos", "provincia": "Burgos", "lat": 42.3470231843327, "lon": -3.7119426182785
},
{ "name": "Hospital de San Antonio", "municipio": "Don Benito", "provincia": "Badajoz", "lat": 38.9600383519245, "lon": -5.86984082555261
},
{ "name": "Parc Sanitari Sant Joan de Deu - Til·Lers", "municipio": "Mollet del Vallès", "provincia": "Barcelona", "lat": 41.5548083973213, "lon": 2.22741716900487
}
];
