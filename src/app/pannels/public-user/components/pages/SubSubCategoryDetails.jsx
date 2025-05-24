import { useLocation, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getSubSubCategoryById } from '../../../../../api';
import Header1 from '../../../../common/header/header1'; 
import { getHeaderConfig } from '../../../../../globals/layout-config';
import LLPRegistrationPage from './LLPRegistrationPage';
import TrademarksPage from './TrademarkSearch';

function SubSubCategoryDetails() {
    const { id } = useParams();
    const [details, setDetails] = useState(null);
    const currentpath = useLocation().pathname;
    useEffect(() => {
        getSubSubCategoryById(id)?.then(setDetails);
    }, [id]);

    if (!details) return <p>Loading...</p>;

    return (
        <>
            <Header1 _config={getHeaderConfig(currentpath)} />


            <div className="pt-16 max-w-xl mx-auto" style={{marginTop:'7%'}}>
              <LLPRegistrationPage/>
              {/* <TrademarksPage/> */}
            </div>
        </>
    );
}

export default SubSubCategoryDetails;
