
             import { useState, useEffect } from "react";

                   export default function Juego() {
                        const [dificultad, setDificultad] = useState("facil");

                            const config = {
                               facil: { maxIntentos: 10, tiempo: 0, rango: 100 },
                                 medio: { maxIntentos: 7, tiempo: 0, rango: 100 },
                                  dificil: { maxIntentos: 5, tiempo: 25, rango: 100 },
                                   };
 
                                        const [numeroSecreto, setNumeroSecreto] = useState(
                                            Math.floor(Math.random() * config[dificultad].rango) + 1
                                            );
                                            const [intento, setIntento] = useState("");
                                              const [mensaje, setMensaje] = useState("");
                                                const [intentos, setIntentos] = useState(0);
                                                    const [historial, setHistorial] = useState([]);

                                         const [tiempo, setTiempo] = useState(config[dificultad].tiempo);
                                   const [juegoActivo, setJuegoActivo] = useState(true);

                        const [mejorPuntaje, setMejorPuntaje] = useState(() => {
                     return localStorage.getItem(`best_${dificultad}`) || null;
                    });

                        const maxIntentos = config[dificultad].maxIntentos;

                        // ⏱ Temporizador

                         useEffect(() => {

                                    if (dificultad !== "dificil" || !juegoActivo) return;

                                        if (tiempo === 0) {
                                            setMensaje(` Se acabó el tiempo. El número era ${numeroSecreto}`);
                                            setJuegoActivo(false);
                                            return;
                                          }

                                         const intervalo = setInterval(() => {
                                      setTiempo((prev) => prev - 1);
                                 }, 1000);

                         return () => clearInterval(intervalo);
                        }, [tiempo, juegoActivo, dificultad]);

                        //  Reiniciar cuando cambia dificultad
                        useEffect(() => {
                            reiniciarJuego();
                        }, [dificultad]);

                        const verificarNumero = () => {
                            if (!juegoActivo) return;

                               const numero = parseInt(intento);
                                 if (!numero) {
                                      setMensaje("Ingresa un número válido");
                                          return;
                                            }

                                              if (intentos >= maxIntentos) return;

                                         const nuevosIntentos = intentos + 1;
                                     setIntentos(nuevosIntentos);
                                 setHistorial([...historial, numero]);

                            if (numero === numeroSecreto) {
                         const key = `best_${dificultad}`;

                     if (
                     !mejorPuntaje ||
                  nuevosIntentos < parseInt(mejorPuntaje)
                  ) {
                                localStorage.setItem(key, nuevosIntentos);
                                setMejorPuntaje(nuevosIntentos);
                            }

                            setMensaje(`¡Ganaste en ${nuevosIntentos} intentos!`);
                                      setJuegoActivo(false);
                                          } else if (nuevosIntentos === maxIntentos) {
                                              setMensaje(` Perdiste!. El número era ${numeroSecreto}`);
                                                  setJuegoActivo(false);
                                                    } else if (numero < numeroSecreto) {
                                                setMensaje(" El número es mayor");
                                           } else {
                                      setMensaje(" El número es menor");
                                    }
                                };

                const reiniciarJuego = () => {
                        const nuevoNumero =
                               Math.floor(Math.random() * config[dificultad].rango) + 1;

                            setNumeroSecreto(nuevoNumero);
                              setIntento("");
                               setMensaje("");
                                setIntentos(0);
                                 setHistorial([]);
                                   setTiempo(dificultad === "dificil" ? config[dificultad].tiempo : 0);
                                     setJuegoActivo(true);

                            const best = localStorage.getItem(`best_${dificultad}`);
                            setMejorPuntaje(best);
                        };

                            return (
                                <div className="container">
                                <h1>Adivina el Número </h1>

                                {/*  Dificultad */}
                        <select
                                    value={dificultad}
                                    onChange={(e) => setDificultad(e.target.value)}
                                    className="select"
                                >
                                    <option value="facil">Fácil</option>
                                    <option value="medio">Medio</option>
                                    <option value="dificil">Difícil</option>
                        </select>

                                <p>Rango: 1 - {config[dificultad].rango}</p>

                                     {dificultad === "dificil" && (
                                <p className="timer">⏱ Tiempo: {tiempo}s</p>
                                      )}

                                <p>Intentos máximos: {maxIntentos}</p>

                        <input
                                    type="number"
                                    value={intento}
                                    onChange={(e) => setIntento(e.target.value)}
                                    className="input"
                                    disabled={!juegoActivo}
                                />

                        <button
                                    onClick={verificarNumero}
                                    className="button"
                                    disabled={!juegoActivo}
                                >
                                    Intentar
                        </button>

                            <p className="mensaje">{mensaje}</p>
                                <p>Intentos: {intentos}</p>

                                 <p>Historial: {historial.join(", ")}</p>

                                     <p className="best-score">
                                        Mejor puntaje:{" "}
                                          {mejorPuntaje ? `${mejorPuntaje} intentos` : "Sin récord"}
                                            </p>

                                 <button onClick={reiniciarJuego} className="reset">
                                    Reiniciar Juego
                                </button>
                                </div>
                            );
                            
                  }
                  
/**PERSONAS QUE MAS TRAJARON**

Luis Manuel Gomez Perez      
Jaycob Gomez  
Juan Carlos Frias 

** LAS QUE MENOS TRABAJARON **

Erika Graciela Paulino
Alfredo Junior Feliz
Elaine Binet González
Joan Perez Tejeda
Jorge Agdiel Salcedo Álvarez
Wander Perez
Josué Rosario Aquino*/
