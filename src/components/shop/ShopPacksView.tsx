import React from 'react'
import { PayPalScriptProvider, PayPalButtons, usePayPalScriptReducer } from "@paypal/react-paypal-js";
import { PaypalInitialOptions } from '../../Globals';

const ShopPacksView = () => {
    return (
        <div className='row animate__animated animate__fadeIn'>
            <div className='col-md-4 mb-4'>
                <div className='card card-met mt-4'>
                    <div className='card-body'>
                        <div className="d-flex justify-content-between mt-2 mb-4">
                            <div>
                                <b>Paquete #1</b>
                            </div>
                            <div>
                                <span className="badge bg-primary">$2.99</span>
                            </div>
                        </div>
                        <b>Este pack contiene:</b>
                        <div className='metroclub-packs mb-4'>
                            <img src="https://swfs.habbe.es/images/wallet/0.png"></img> 6 liras <br/>
                            <img src="https://swfs.habbe.es/images/wallet/-1.png"></img> 15 créditos <br/>
                            <img src="https://swfs.habbe.es/images/wallet/5.png"></img> 3 riales (<b>bonus</b>) <br/>
                        </div>
                        <PayPalScriptProvider options={PaypalInitialOptions}>
                            <PayPalButtons createOrder={(data, actions) => {
                                return actions.order.create({
                                    purchase_units: [
                                        {
                                            amount: {
                                                value: "1.99",
                                            },
                                        },
                                    ],
                                });
                            }}/>
                        </PayPalScriptProvider>
                    </div>
                </div>
            </div>
            <div className='col-md-4 mb-4'>
                <div className='card card-met mt-4'>
                    <div className='card-body'>
                        <div className="d-flex justify-content-between mt-2 mb-4">
                            <div>
                                <b>Paquete #2</b>
                            </div>
                            <div>
                                <span className="badge bg-primary">$4.99</span>
                            </div>
                        </div>
                        <b>Este pack contiene:</b>
                        <div className='metroclub-packs mb-4'>
                            <img src="https://swfs.habbe.es/images/wallet/0.png"></img> 14 liras <br/>
                            <img src="https://swfs.habbe.es/images/wallet/-1.png"></img> 35 créditos <br/>
                            <img src="https://swfs.habbe.es/images/wallet/5.png"></img> 6 riales (<b>bonus</b>) <br/>
                        </div>
                        <PayPalScriptProvider options={PaypalInitialOptions}>
                            <PayPalButtons createOrder={(data, actions) => {
                                return actions.order.create({
                                    purchase_units: [
                                        {
                                            amount: {
                                                value: "1.99",
                                            },
                                        },
                                    ],
                                });
                            }}/>
                        </PayPalScriptProvider>
                    </div>
                </div>
            </div>
            <div className='col-md-4 mb-4'>
                <div className='card card-met mt-4'>
                    <div className='card-body'>
                        <div className="d-flex justify-content-between mt-2 mb-4">
                            <div>
                                <b>Paquete #3</b>
                            </div>
                            <div>
                                <span className="badge bg-primary">$7.99</span>
                            </div>
                        </div>
                        <b>Este pack contiene:</b>
                        <div className='metroclub-packs mb-4'>
                            <img src="https://swfs.habbe.es/images/wallet/0.png"></img> 20 liras <br/>
                            <img src="https://swfs.habbe.es/images/wallet/-1.png"></img> 50 créditos <br/>
                            <img src="https://swfs.habbe.es/images/wallet/5.png"></img> 9 riales (<b>bonus</b>) <br/>
                        </div>
                        <PayPalScriptProvider options={PaypalInitialOptions}>
                            <PayPalButtons createOrder={(data, actions) => {
                                return actions.order.create({
                                    purchase_units: [
                                        {
                                            amount: {
                                                value: "1.99",
                                            },
                                        },
                                    ],
                                });
                            }}/>
                        </PayPalScriptProvider>
                    </div>
                </div>
            </div>
            <div className='col-md-4 mb-4'>
                <div className='card card-met mt-4'>
                    <div className='card-body'>
                        <div className="d-flex justify-content-between mt-2 mb-4">
                            <div>
                                <b>Paquete #4</b>
                            </div>
                            <div>
                                <span className="badge bg-primary">$10.99</span>
                            </div>
                        </div>
                        <b>Este pack contiene:</b>
                        <div className='metroclub-packs mb-4'>
                            <img src="https://swfs.habbe.es/images/wallet/0.png"></img> 44 liras <br/>
                            <img src="https://swfs.habbe.es/images/wallet/-1.png"></img> 110 créditos <br/>
                            <img src="https://swfs.habbe.es/images/wallet/5.png"></img> 20 riales (<b>bonus</b>) <br/>
                        </div>
                        <PayPalScriptProvider options={PaypalInitialOptions}>
                            <PayPalButtons createOrder={(data, actions) => {
                                return actions.order.create({
                                    purchase_units: [
                                        {
                                            amount: {
                                                value: "1.99",
                                            },
                                        },
                                    ],
                                });
                            }}/>
                        </PayPalScriptProvider>
                    </div>
                </div>
            </div>
            <div className='col-md-4 mb-4'>
                <div className='card card-met mt-4'>
                    <div className='card-body'>
                        <div className="d-flex justify-content-between mt-2 mb-4">
                            <div>
                                <b>Paquete #5</b>
                            </div>
                            <div>
                                <span className="badge bg-primary">$22.99</span>
                            </div>
                        </div>
                        <b>Este pack contiene:</b>
                        <div className='metroclub-packs mb-4'>
                            <img src="https://swfs.habbe.es/images/wallet/0.png"></img> 60 liras <br/>
                            <img src="https://swfs.habbe.es/images/wallet/-1.png"></img> 150 créditos <br/>
                            <img src="https://swfs.habbe.es/images/wallet/5.png"></img> 27 riales (<b>bonus</b>) <br/>
                        </div>
                        <PayPalScriptProvider options={PaypalInitialOptions}>
                            <PayPalButtons createOrder={(data, actions) => {
                                return actions.order.create({
                                    purchase_units: [
                                        {
                                            amount: {
                                                value: "1.99",
                                            },
                                        },
                                    ],
                                });
                            }}/>
                        </PayPalScriptProvider>
                    </div>
                </div>
            </div>
            <div className='col-md-4 mb-4'>
                <div className='card card-met mt-4'>
                    <div className='card-body'>
                        <div className="d-flex justify-content-between mt-2 mb-4">
                            <div>
                                <b>Paquete #6</b>
                            </div>
                            <div>
                                <span className="badge bg-primary">$29.99</span>
                            </div>
                        </div>
                        <b>Este pack contiene:</b>
                        <div className='metroclub-packs mb-4'>
                            <img src="https://swfs.habbe.es/images/wallet/0.png"></img> 75 liras <br/>
                            <img src="https://swfs.habbe.es/images/wallet/-1.png"></img> 220 créditos <br/>
                            <img src="https://swfs.habbe.es/images/wallet/5.png"></img> 35 riales (<b>bonus</b>) <br/>
                        </div>
                        <PayPalScriptProvider options={PaypalInitialOptions}>
                            <PayPalButtons createOrder={(data, actions) => {
                                return actions.order.create({
                                    purchase_units: [
                                        {
                                            amount: {
                                                value: "1.99",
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

export default ShopPacksView
