import React from 'react'
import { PayPalScriptProvider, PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import { PaypalInitialOptions } from '../../Globals';

const ShopMetroClubView = () => {
    const handleTransaction = (details) => {

    }
    
    return (
        <div className='row animate__animated animate__fadeIn'>
            <div className='col-md-8'>
                <div className='home-section-title mt-4 mb-2'>MetroClub</div>
                <div className='card card-met'>
                    <div className='card-body metroclub-fs'>
                        <b>Obtén un montón de ventajas para que tú experiencia sea aún más divertida.</b>
                        <div className="row">
                            <div className="col-md-8">
                                <hr />
                                <i className="fad fa-question-circle" /> <b>¿Qué beneficios trae esta subscripción mensual?</b>
                                <li>Comprar rares, insignias y ropa exclusiva.</li>
                                <li>Ingresar en salas llenas.</li>
                                <li>Los 30-31 días de duración de la membresía, obtendrás premios exclusivos mediante el calendario único.</li>
                                <li>Tendrás un enable y bubble exclusivo.</li>
                                <li>No te ausentarás.</li>
                                <li>Tendrás acceso a furnis exclusivos en el catálogo VIP.</li>
                                <li>Realizar más de 30 invitaciones mediante la consola.</li>
                                <li>Enviar mensajes burbuja sin ningún límite y el sistema no te muteará.</li>
                                <li>Tu keko aparecerá en el salón de la fama en la web de HabbiPlus.</li>
                                <li>Crear más de 250 apartamentos (normal 150).</li>
                                <li>No tendrás anuncios en el client.</li>
                                <li>¡Obtendrás un bono exclusivo por suscribirte! (00 créditos y 00 liras)</li>
                                <li>Cambiar tu nombre de usuario por uno que no esté en uso.</li>
                                <li>Utilizar los siguientes comandos de interacción:</li>
                                <li>Youtube Room.</li>
                                <li>¡Modificar el fondo de las ventanas y el color de la interfaz!</li>
                                <li>Utilizar los siguientes comandos de interacción:</li>
                                <ul>
                                    <li>:vomitar para vomitar a otro usuario.</li>
                                    <li>:cantar para cantar las canciones predeterminadas.</li>
                                    <li>:lava para echar lava a otro usuario.</li>
                                    <li>:casarse podrás enviarle una invitación a cualquier usuario para casarse contigo.</li>
                                    <li>:rps para jugar piedra papel o tijera con cualquier usuario.</li>
                                    <li>:frase para establecer una frase personalizada cuando ingreses a una sala.</li>
                                    <li>:prefijo para establecer un prefijo personalizado</li>
                                </ul>
                            </div>
                            <div className="col-md-4">
                                <img src={require("../../assets/images/hc.png")} className="img-fluid" style={{ float: 'right' }} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='col-md-4'>
                <div className='home-section-title mt-4 mb-2'>Comprar MetroClub</div>
                <div className='card card-met'>
                    <div className='card-body metroclub-price'>
                        <div className="d-flex justify-content-between mb-4">
                            <div>
                                <b>MetroClub</b>
                            </div>
                            <div>
                                <span className="badge bg-primary">$5.99</span>
                            </div>
                        </div>
                        <PayPalScriptProvider options={PaypalInitialOptions}>
                            <PayPalButtons createOrder={(data, actions) => {
                                return actions.order.create({
                                    purchase_units: [
                                        {
                                            amount: {
                                                value: "5.99",
                                            },
                                        },
                                    ],
                                });
                            }}/>
                        </PayPalScriptProvider>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ShopMetroClubView
