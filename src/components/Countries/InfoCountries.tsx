import React, { ReactNode } from 'react';
import { useSelector } from 'react-redux';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { AppLoading } from '../../components/Skeleton';

import MountListCountries from '../Mount';
import Loading from '../Load';

import { ICountry, TListData, Country } from '../../interfaces';
import { toRequestOne } from '../../service';
import { DEFAULT } from '../../constants';

interface ICountryResponse {
    data: Country[] | Country | null | undefined
}

const getDetails = (data: Country[] | Country | null | undefined): Country[] => {
    if (!data) {
        return []
    }

    return Array.isArray(data) ? data.filter(Boolean) : [data]
}

export const InfoCountries = () => {
    const country = useSelector((state: ICountry) => state.country.country);
    const hasSelection = Boolean(country) && country !== DEFAULT.title;
    const { data, isPending, isFetching, isError, isPlaceholderData } = useQuery({
        queryKey: ['country', country],
        queryFn: () => toRequestOne(country),
        enabled: hasSelection,
        placeholderData: keepPreviousData,
    });

    if (!hasSelection) {
        return (
            <section className="container country-details-panel">
                <div className="country-details-content">
                    <Loading type='warning'>{DEFAULT.title}</Loading>
                </div>
            </section>
        );
    }

    const detailsList = getDetails(data?.data);
    const detailNodes: ReactNode = detailsList.map((el, index) => {
        const detail = el as Country
        return <MountListCountries data={detail as unknown as TListData} key={`${JSON.stringify(el)}-${index}`} />
    })
    const isLoadingNewCountry = isFetching && isPlaceholderData;

    let content: ReactNode;
    if (isError && detailsList.length === 0) {
        content = <Loading type='danger'>Unable to load country details right now.</Loading>;
    } else if (detailsList.length === 0) {
        content = isPending || (isFetching && !isPlaceholderData)
            ? <AppLoading />
            : <Loading type='warning'>{`No details available for ${country}.`}</Loading>;
    } else {
        content = detailNodes;
    }

    return (
        <section className="container country-details-panel">
            {isLoadingNewCountry ? (
                <Loading type='info'>{`Loading details for ${country}...`}</Loading>
            ) : null}
            <div className="country-details-content">{content}</div>
        </section>
    )
}
