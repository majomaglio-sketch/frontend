import React, { useMemo, useState } from 'react'
import ShopMetroClubView from './ShopMetroClubView';
import ShopPacksView from './ShopPacksView';

import "./Shop.scss";

const ShopView = () => {
    const [category, setCategory] = useState("metroclub");

    const ShowCategory = () => {
        switch (category) {
            case "metroclub":
                return <ShopMetroClubView />

            case "packs":
                return <ShopPacksView />

            default:
                return <ShopMetroClubView />
        }
    }

    const categoryCached = useMemo(() => <ShowCategory />, [category]);

    return (
        <div className='container animate__animated animate__fadeIn'>
            <div className='row'>
                <div className='col-md-12 mt-4'>
                    <div className='home-section-title mb-2'>Categorías</div>
                </div>
                <div className='row gx-1'>
                    <div className='col-md-6 mb-2'>
                        <button onClick={() => setCategory("metroclub")} className='btn btn-met-dark w-100'>
                            MetroClub
                        </button>
                    </div>
                    <div className='col-md-6 mb-2'>
                        <button onClick={() => setCategory("packs")} className='btn btn-met-dark w-100'>
                            Paquetes
                        </button>
                    </div>
                </div>
            </div>
            
            {categoryCached}
        </div>
    )
}

export default ShopView
