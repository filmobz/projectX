import { t } from 'i18next'
import { useTranslation } from "react-i18next";
import React from 'react'

export default function Phon() {
    const { t, i18n } = useTranslation();
    return (
        <div>
            <div className="absolute w-full text-white text-center">
                <img
                    className="w-full h-max absolute"
                    src="src/assets/Rectangle 48.png"
                    alt=""
                />

                <div className="relative pt-52 inset-0 flex flex-col items-center justify-center px-4">
                    <p className="mb-2">{t("title_small")}</p>

                    <h1 className="text-5xl font-bold mb-4">
                       {t("title_main")} <br />
                        
                    </h1>

                    <p className="mb-6">
                       {t("ubtitle")}
                    </p>

                    <div className="flex gap-4">
                        <button className="px-6 py-2 text-3xl rounded-2xl bg-orange-500 ">
                            {t("playstore")}
                        </button>
                        <button className="px-6 py-2 border border-white text-3xl rounded-2xl">
                            {t("appstore")}
                        </button>
                    </div>
                </div>
            </div>

        </div>
    )
}
