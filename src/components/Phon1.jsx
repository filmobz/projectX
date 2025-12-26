import { t } from 'i18next'
import { useTranslation } from "react-i18next";
import React from 'react'

export default function Phon1() {
    const { t, i18n } = useTranslation();
    return (
        <div className='flex flex-col justify-between items-center pb-10'>
            <div>

                <img className='relative pt-96 ' src="src\assets\Group 53.png" alt="" />
            </div>
            <div className='flex flex-col gap-5 items-center'>
                <div className='border-b-2 w-96 text-gray-400 h-full' ></div>
                <h1 className='text-5xl font-semibold'>{t("title2")}</h1>
            </div>
        </div>
    )
}
