const produtos = {
    basculante: {
        titulo: "Basculante",
        descricao: "Implementos basculantes para diferentes aplicações no transporte.",
        modelos: [
            {
                id: "rodotrem avant roda",
                nome: "Rodotrem Basculante",
                descricao: "Engate 5ª roda — 06 eixos 6x4",
                imagens: ["../images/basculante/basculante/rodotrem_basculante_eng_5_roda_06_eixos_6x4/img1.webp",
                    "../images/basculante/basculante/rodotrem_basculante_eng_5_roda_06_eixos_6x4/img2.webp",
                    "../images/basculante/basculante/rodotrem_basculante_eng_5_roda_06_eixos_6x4/img3.webp",
                    "../images/basculante/basculante/rodotrem_basculante_eng_5_roda_06_eixos_6x4/img4.webp"],
                especificacoes: [],
                manual: "..//manuais/basculante.pdf"
            },
            {
                id: "rodotrem-avant-engate-esferico",
                nome: "Rodotrem Basculante",
                descricao: "03 eixos distanciados 30m³",
                imagens: ["../images/basculante/basculante/semirreboque_basculante_3_eixos_distanciados_30m3/img1.webp",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_distanciados_30m3/img2.webp",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_distanciados_30m3/img3.webp",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_distanciados_30m3/img4.webp"],
                especificacoes: [],
                manual: "..//manuais/basculante.pdf"
            },
            {
                id: "semirreboque-distanciados",
                nome: "Semirreboque Basculante",
                descricao: "03 eixos juntos 30m³ ",
                imagens: [ "../images/basculante/basculante/semirreboque_basculante_3_eixos_junto_30m3/img1.png",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_junto_30m3/img2.webp",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_junto_30m3/img3.webp",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_junto_30m3/img4.webp"],
                especificacoes: [],
                manual: "..//manuais/basculante.pdf"
            },
            {
                id: "semirreboque-1-2",
                nome: "Semirreboque Basculante",
                descricao: "03 eixos juntos 45m³ 6X2",
                imagens: [ "../images/basculante/basculante/semirreboque_basculante_3_eixos_juntos_45m3_6x2/img1.png",
                     "../images/basculante/basculante/semirreboque_basculante_3_eixos_juntos_45m3_6x2/img2.webp",
                      "../images/basculante/basculante/semirreboque_basculante_3_eixos_juntos_45m3_6x2/img3.webp",
                       "../images/basculante/basculante/semirreboque_basculante_3_eixos_juntos_45m3_6x2/img4.webp" ],
                especificacoes: [],
                manual: "..//manuais/basculante.pdf"
            },
            {
                id: "semirreboque-curta",
                nome: "Semirreboque Basculante",
                descricao: "03 eixos juntos 65m³ 6X2",
                imagens: [ "../images/basculante/basculante/semirreboque_basculante_3_eixos_juntos_65m3_6x2/img1.webp",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_juntos_65m3_6x2/img2.webp",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_juntos_65m3_6x2/img3.webp",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_juntos_65m3_6x2/img4.webp"],
                especificacoes: [],
                manual: "..//manuais/basculante.pdf"
            },
            {
                id: "semirreboque-lixeira",
                nome: "Semirreboque Basculante",
                descricao: "03 eixos mistos 30m³ ",
                imagens: ["../images/basculante/basculante/semirreboque_basculante_3_eixos_mistos_30m3/img1.webp",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_mistos_30m3/img2.webp",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_mistos_30m3/img3.webp",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_mistos_30m3/img4.webp"],
                especificacoes: [],
                manual: "..//manuais/basculante.pdf"
            },
            {
                id: "semirreboque-longa",
                nome: "Semirreboque Basculante",
                descricao: "03 eixos mistos 30m³ 4X202",
                imagens: ["../images/basculante/basculante/semirreboque_basculante_3_eixos_mistos_30m3_4x202/img1.webp",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_mistos_30m3_4x202/img2.webp",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_mistos_30m3_4x202/img3.webp",
                    "../images/basculante/basculante/semirreboque_basculante_3_eixos_mistos_30m3_4x202/img4.webp",],
                especificacoes: [],
                manual: "..//manuais/basculante.pdf"
            },
            {
                id: "semirreboque-3-eixos",
                nome: "Semirreboque Basculante",
                descricao: "04 eixos 55m³",
                imagens: ["../images/basculante/basculante/semirreboque_basculante_4_eixos_55m3/img1.webp",
                    "../images/basculante/basculante/semirreboque_basculante_4_eixos_55m3/img2.webp",
                    "../images/basculante/basculante/semirreboque_basculante_4_eixos_55m3/img3.webp",
                    "../images/basculante/basculante/semirreboque_basculante_4_eixos_55m3/img4.webp"
                ],
                especificacoes: [],
                manual: "..//manuais/basculante.pdf"
            },
        
        ]
    },

    graneleira: {
        titulo: "Graneleira",
        descricao: "Implementos para transporte de cargas agrícolas e granel.",
        modelos: [
            {
                id: "bitrem7500",
                nome: "Britem Graneleira",
                descricao: "06 eixos 7500 7500",
                imagens: ["..//images/graneleiro/graneleira/bitrem_graneleiro_3_eixos_7500_7500/img1.webp",
                    "..//images/graneleiro/graneleira/bitrem_graneleiro_3_eixos_7500_7500/img2.webp",
                    "..//images/graneleiro/graneleira/bitrem_graneleiro_3_eixos_7500_7500/img3.webp",
                    "..//images/graneleiro/graneleira/bitrem_graneleiro_3_eixos_7500_7500/img4.webp"],
                especificacoes: [],
                manual: "..//manuais/graneleira.pdf"
            },

            {
                id: "bitrem12500",
                nome: "Britem Graneleira",
                descricao: "06 eixos 12500 + 12500",
                imagens: ["..//images/graneleiro/graneleira/bitrenzao_graneleira__6_eixos_12500+12500/img1.webp",
                    "..//images/graneleiro/graneleira/bitrenzao_graneleira__6_eixos_12500+12500/img2.webp",
                    "..//images/graneleiro/graneleira/bitrenzao_graneleira__6_eixos_12500+12500/img3.webp",
                    "..//images/graneleiro/graneleira/bitrenzao_graneleira__6_eixos_12500+12500/img4.webp"],
                especificacoes: [],
                manual: "..//manuais/graneleira.pdf"
            },

             {
                id: "rodotrem9400",
                nome: "Rodotrem Graneleira",
                descricao: "06 eixos 9400 + 9400 eng 5º roda",
                imagens: ["..//images/graneleiro/graneleira/rodotrem_graneleira_6_eixos_9400+9400_eng_5a_roda/img1.webp",
                    "..//images/graneleiro/graneleira/rodotrem_graneleira_6_eixos_9400+9400_eng_5a_roda/img2.webp",
                    "..//images/graneleiro/graneleira/rodotrem_graneleira_6_eixos_9400+9400_eng_5a_roda/img3.webp",
                    "..//images/graneleiro/graneleira/rodotrem_graneleira_6_eixos_9400+9400_eng_5a_roda/img4.webp"],
                especificacoes: [],
                manual: "..//manuais/graneleira.pdf"
            },

              {
                id: "rodotrem9400_2",
                nome: "Rodotrem Graneleira",
                descricao: "06 eixos 9400 + 9400 eng esférico",
                imagens: ["..//images/graneleiro/graneleira/rodotrem_graneleira_6_eixos_9400+9400_eng_enferico/img1.webp",
                    "..//images/graneleiro/graneleira/rodotrem_graneleira_6_eixos_9400+9400_eng_enferico/img2.webp",
                    "..//images/graneleiro/graneleira/rodotrem_graneleira_6_eixos_9400+9400_eng_enferico/img3.webp",
                    "..//images/graneleiro/graneleira/rodotrem_graneleira_6_eixos_9400+9400_eng_enferico/img4.webp"],
                especificacoes: [],
                manual: "..//manuais/graneleira.pdf"
            },

            {
                id: "semirreboque11500",
                nome: "Semirreboque Graneleira",
                descricao: "02 eixos distanciados 11500 6x2",
                imagens: ["..//images/graneleiro/graneleira/semirreboque_graneleira_2_eixos_distanciados_11500 6x2/img1.webp",
                    "..//images/graneleiro/graneleira/semirreboque_graneleira_2_eixos_distanciados_11500 6x2/img2.webp",
                    "..//images/graneleiro/graneleira/semirreboque_graneleira_2_eixos_distanciados_11500 6x2/img3.webp",
                    "..//images/graneleiro/graneleira/semirreboque_graneleira_2_eixos_distanciados_11500 6x2/img4.webp"],
                especificacoes: [],
                manual: "..//manuais/graneleira.pdf"
            },

            {
                id: "semirreboque13500",
                nome: "Semirreboque Graneleira",
                descricao: "03 eixos distanciados 13500",
                imagens: ["..//images/graneleiro/graneleira/semirreboque_graneleira_3_eixos_distanciados_13500/img1.webp",
                    "..//images/graneleiro/graneleira/semirreboque_graneleira_3_eixos_distanciados_13500/img2.webp",
                    "..//images/graneleiro/graneleira/semirreboque_graneleira_3_eixos_distanciados_13500/img3.webp",
                    "..//images/graneleiro/graneleira/semirreboque_graneleira_3_eixos_distanciados_13500/img4.webp"],
                especificacoes: [],
                manual: "..//manuais/graneleira.pdf"
            },

            {
                id: "semirreboque13500_6x2",
                nome: "Semirreboque Graneleira",
                descricao: "03 eixos distanciados 13500 6X2",
                imagens: ["..//images/graneleiro/graneleira/semirreboque_graneleira_3_eixos_juntos_13500_6x2/img1.webp",
                    "..//images/graneleiro/graneleira/semirreboque_graneleira_3_eixos_juntos_13500_6x2/img2.webp",
                    "..//images/graneleiro/graneleira/semirreboque_graneleira_3_eixos_juntos_13500_6x2/img3.webp",
                    "..//images/graneleiro/graneleira/semirreboque_graneleira_3_eixos_juntos_13500_6x2/img4.webp"],
                especificacoes: [],
                manual: "..//manuais/graneleira.pdf"
            },

            {
                id: "semirreboque13500_2",
                nome: "Semirreboque Graneleira",
                descricao: "04 eixos 13500",
                imagens: ["..//images/graneleiro/graneleira/semirreboque_graneleira_4_eixos_13500/img1.webp",
                    "..//images/graneleiro/graneleira/semirreboque_graneleira_4_eixos_13500/img2.webp",
                    "..//images/graneleiro/graneleira/semirreboque_graneleira_4_eixos_13500/img3.webp",
                    "..//images/graneleiro/graneleira/semirreboque_graneleira_4_eixos_13500/img4.webp"],
                especificacoes: [],
                manual: "..//manuais/graneleira.pdf"
            }
        ]
    },

    tanque: {
        titulo: "Tanque",
        descricao: "Implementos tanque para transporte de líquidos.",
        modelos: [
             {
                id: "tanque22000l",
                nome: "Bitrem tanque",
                descricao: "04 eixos 22000L + 24000L",
                imagens: ["..//images/tanque/tanque/bitrem_tanque_4_eixos_22000L+24000L/img1.png",
                    "..//images/tanque/tanque/bitrem_tanque_4_eixos_22000L+24000L/img2.png",
                    "..//images/tanque/tanque/bitrem_tanque_4_eixos_22000L+24000L/img3.png",
                    "..//images/tanque/tanque/bitrem_tanque_4_eixos_22000L+24000L/img4.png"],
                especificacoes: [],
                manual: "..//manuais/tanque.pdf"
            },

            {
                id: "tanque27000l",
                nome: "Bitrem tanque",
                descricao: "27000L + 35000L",
                imagens: ["..//images/tanque/tanque/bitrenzao_tanque_27000L+35000L/img1.png",
                    "..//images/tanque/tanque/bitrenzao_tanque_27000L+35000L/img2.png",
                    "..//images/tanque/tanque/bitrenzao_tanque_27000L+35000L/img3.png",
                    "..//images/tanque/tanque/bitrenzao_tanque_27000L+35000L/img4.png"],
                especificacoes: [],
                manual: "..//manuais/tanque.pdf"
            },

            {
                id: "tanque30000L",
                nome: "Semirreboque tanque",
                descricao: "03 eixos 30000L",
                imagens: ["..//images/tanque/tanque/semirreboque_tanque_3_eixo_30000L/img1.png",
                    "..//images/tanque/tanque/semirreboque_tanque_3_eixo_30000L/img2.png",
                    "..//images/tanque/tanque/semirreboque_tanque_3_eixo_30000L/img3.png",
                    "..//images/tanque/tanque/semirreboque_tanque_3_eixo_30000L/img4.png"],
                especificacoes: [],
                manual: "..//manuais/tanque.pdf"
            },

            {
                id: "tanque35000L",
                nome: "Semirreboque tanque",
                descricao: "03 eixos 35000L",
                imagens: ["..//images/tanque/tanque/semirreboque_tanque_3_eixos_35000L/img1.png",
                    "..//images/tanque/tanque/semirreboque_tanque_3_eixos_35000L/img2.png",
                    "..//images/tanque/tanque/semirreboque_tanque_3_eixos_35000L/img3.png",
                    "..//images/tanque/tanque/semirreboque_tanque_3_eixos_35000L/img4.png"],
                especificacoes: [],
                manual: "..//manuais/tanque.pdf"
            },

            {
                id: "tanque4_eixos 50000L",
                nome: "Semirreboque tanque",
                descricao: "04 eixos 50000L",
                imagens: ["..//images/tanque/tanque/semirreboque_tanque_4_eixos_50000L/img1.png",
                    "..//images/tanque/tanque/semirreboque_tanque_4_eixos_50000L/img2.png",
                    "..//images/tanque/tanque/semirreboque_tanque_4_eixos_50000L/img3.png",
                    "..//images/tanque/tanque/semirreboque_tanque_4_eixos_50000L/img4.png"],
                especificacoes: [],
                manual: "..//manuais/tanque.pdf"
            },

            {
                id: "tanque4_eixos_comp 50000L",
                nome: "Semirreboque tanque",
                descricao: "04 eixos 50000L compartimentado",
                imagens: ["..//images/tanque/tanque/semirreboque_tanque_4_eixos_50000L_compartimentado/img1.png",
                    "..//images/tanque/tanque/semirreboque_tanque_4_eixos_50000L_compartimentado/img2.png",
                    "..//images/tanque/tanque/semirreboque_tanque_4_eixos_50000L_compartimentado/img3.png",
                    "..//images/tanque/tanque/semirreboque_tanque_4_eixos_50000L_compartimentado/img4.png"],
                especificacoes: [],
                manual: "..//manuais/tanque.pdf"
            }

        ]
    },

    furgao_lonado: {
        titulo: "Furgão Lonado",
        descricao: "Implementos para transporte de cargas com cobertura lonada.",
        modelos: [
             {
                id: "bitremlonado12400",
                nome: "Bitrem lonado",
                descricao: "4 eixos 12400 + 12400 deslizante",
                imagens: ["..//images/furgao_lonado/furgao_lonado/bitrem_lonado_4_eixos_12400+12400_deslizante/img1.png",
                "..//images/furgao_lonado/furgao_lonado/bitrem_lonado_4_eixos_12400+12400_deslizante/img2.png",
               "..//images/furgao_lonado/furgao_lonado/bitrem_lonado_4_eixos_12400+12400_deslizante/img3.png",
                "..//images/furgao_lonado/furgao_lonado/bitrem_lonado_4_eixos_12400+12400_deslizante/img4.png",],
                especificacoes: [],
                manual: "..//manuais/furgao_lonado.pdf"
            },

            {
                id: "bitremlonado12400_2",
                nome: "Bitrem lonado",
                descricao: "6 eixos 12400 deslizante",
                imagens: ["..//images/furgao_lonado/furgao_lonado/bitrenzao_furgao_lonado_6_eixos_12400_deslizante/img1.png",
                "..//images/furgao_lonado/furgao_lonado/bitrenzao_furgao_lonado_6_eixos_12400_deslizante/img2.png",
                "..//images/furgao_lonado/furgao_lonado/bitrenzao_furgao_lonado_6_eixos_12400_deslizante/img3.png",
                "..//images/furgao_lonado/furgao_lonado/bitrenzao_furgao_lonado_6_eixos_12400_deslizante/img4.png"],
                especificacoes: [],
                manual: "..//manuais/furgao_lonado.pdf"
            },

            {
                id: "rodotremlonado",
                nome: "Rodotrem lonado",
                descricao: "6 eixos 12400 + 12400 5º roda",
                imagens: ["..//images/furgao_lonado/furgao_lonado/rodotrem_lonado__6_eixos_12400+12400_5a_roda/img1.png",
                "..//images/furgao_lonado/furgao_lonado/rodotrem_lonado__6_eixos_12400+12400_5a_roda/img2.png",
                "..//images/furgao_lonado/furgao_lonado/rodotrem_lonado__6_eixos_12400+12400_5a_roda/img3.png",
                "..//images/furgao_lonado/furgao_lonado/rodotrem_lonado__6_eixos_12400+12400_5a_roda/img4.png"],
                especificacoes: [],
                manual: "..//manuais/furgao_lonado.pdf"
            },

            {
                id: "semirreboque15350",
                nome: "Semirreboque furgão lonado",
                descricao: "3 eixos juntos 15350",
                imagens: ["..//images/furgao_lonado/furgao_lonado/semirreboque_furgao_lonado_3_eixos_juntos_15350/img1.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_furgao_lonado_3_eixos_juntos_15350/img2.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_furgao_lonado_3_eixos_juntos_15350/img3.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_furgao_lonado_3_eixos_juntos_15350/img4.png"],
                especificacoes: [],
                manual: "..//manuais/furgao_lonado.pdf"
            },

            {
                id: "semirreboque15350_2",
                nome: "Semirreboque furgão lonado",
                descricao: "4 eixos 15350",
                imagens: ["..//images/furgao_lonado/furgao_lonado/semirreboque_furgao_lonado_4_eixos_15350/img1.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_furgao_lonado_4_eixos_15350/img2.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_furgao_lonado_4_eixos_15350/img3.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_furgao_lonado_4_eixos_15350/img4.png"],
                especificacoes: [],
                manual: "..//manuais/furgao_lonado.pdf"
            },

              {
                id: "semirreboque11500",
                nome: "Semirreboque furgão lonado",
                descricao: "2 eixos distanciados 11500",
                imagens: ["..//images/furgao_lonado/furgao_lonado/semirreboque_lonado_2_eixos_distanciados_11500/img1.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_lonado_2_eixos_distanciados_11500/img2.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_lonado_2_eixos_distanciados_11500/img3.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_lonado_2_eixos_distanciados_11500/img4.png"],
                especificacoes: [],
                manual: "..//manuais/furgao_lonado.pdf"
            },

            {
                id: "semirreboque15350",
                nome: "Semirreboque furgão lonado",
                descricao: "3 eixos distanciados 15350",
                imagens: ["..//images/furgao_lonado/furgao_lonado/semirreboque_lonado_3_eixos_distanciados_15350/img1.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_lonado_3_eixos_distanciados_15350/img2.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_lonado_3_eixos_distanciados_15350/img3.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_lonado_3_eixos_distanciados_15350/img4.png"],
                especificacoes: [],
                manual: "..//manuais/furgao_lonado.pdf"
            },

            {
                id: "semirreboquemisto",
                nome: "Semirreboque furgão lonado",
                descricao: "4 eixos mistos bebideiro com porta",
                imagens: ["..//images/furgao_lonado/furgao_lonado/semirreboque_lonado_4_eixos_mistos_15300_bebideiro_com_porta/img1.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_lonado_4_eixos_mistos_15300_bebideiro_com_porta/img2.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_lonado_4_eixos_mistos_15300_bebideiro_com_porta/img3.png",
                "..//images/furgao_lonado/furgao_lonado/semirreboque_lonado_4_eixos_mistos_15300_bebideiro_com_porta/img4.png"],
                especificacoes: [],
                manual: "..//manuais/furgao_lonado.pdf"
            }            
        ]
    },

    furgao_aluminio: {
        titulo: "Furgão Alumínio",
        descricao: "Implementos para transporte com estrutura e fechamento em alumínio.",
        modelos: [
             {
                id: "bitremaluminio12400",
                nome: "Bitrem furgão alumínio",
                descricao: "06 eixos 12400 + 12400 deslizante",
                imagens: ["..//images/furgao_aluminio/furgao_aluminio/bitrenzao_aluminio_6_eixos_12400+12400_deslizante/img1.png",
                    "..//images/furgao_aluminio/furgao_aluminio/bitrenzao_aluminio_6_eixos_12400+12400_deslizante/img2.png",
                    "..//images/furgao_aluminio/furgao_aluminio/bitrenzao_aluminio_6_eixos_12400+12400_deslizante/img3.png",
                    "..//images/furgao_aluminio/furgao_aluminio/bitrenzao_aluminio_6_eixos_12400+12400_deslizante/img4.png"
                ],
                especificacoes: [],
                manual: "..//manuais/furgao_aluminio.pdf"
            },

              {
                id: "bitremaluminio12400_2",
                nome: "Bitrem furgão alumínio",
                descricao: "04 eixos 12400 + 1200 deslizante",
                imagens: ["..//images/furgao_aluminio/furgao_aluminio/bitrenzao_fugao_aluminio_4_eixos_12400+1200_deslizante/img1.png",
                    "..//images/furgao_aluminio/furgao_aluminio/bitrenzao_fugao_aluminio_4_eixos_12400+1200_deslizante/img2.png",
                    "..//images/furgao_aluminio/furgao_aluminio/bitrenzao_fugao_aluminio_4_eixos_12400+1200_deslizante/img3.png",
                    "..//images/furgao_aluminio/furgao_aluminio/bitrenzao_fugao_aluminio_4_eixos_12400+1200_deslizante/img4.png"],
                especificacoes: [],
                manual: "..//manuais/furgao_aluminio.pdf"
            },

            {
                id: "bitremaluminio12400_3",
                nome: "Bitrem furgão alumínio",
                descricao: "06 eixos 12400 + 12400 deslizante",
                imagens: ["..//images/furgao_aluminio/furgao_aluminio/bitrenzao_furgao_aluminio_6_eixos_12400+12400_deslizante/img1.png",
                    "..//images/furgao_aluminio/furgao_aluminio/bitrenzao_furgao_aluminio_6_eixos_12400+12400_deslizante/img2.png",
                    "..//images/furgao_aluminio/furgao_aluminio/bitrenzao_furgao_aluminio_6_eixos_12400+12400_deslizante/img3.png",
                    "..//images/furgao_aluminio/furgao_aluminio/bitrenzao_furgao_aluminio_6_eixos_12400+12400_deslizante/img4.png"],
                especificacoes: [],
                manual: "..//manuais/furgao_aluminio.pdf"
            },

            {
                id: "bitremaluminio2eixos",
                nome: "Bitrem furgão alumínio",
                descricao: "02 eixos 15350 distanciados",
                imagens: ["..//images/furgao_aluminio/furgao_aluminio/furgao_aluminio_2_eixos_distanciados_15350/img1.png",
                    "..//images/furgao_aluminio/furgao_aluminio/furgao_aluminio_2_eixos_distanciados_15350/img2.png",
                    "..//images/furgao_aluminio/furgao_aluminio/furgao_aluminio_2_eixos_distanciados_15350/img3.png",
                    "..//images/furgao_aluminio/furgao_aluminio/furgao_aluminio_2_eixos_distanciados_15350/img4.png"],
                especificacoes: [],
                manual: "..//manuais/furgao_aluminio.pdf"
            },

            {
                id: "bitremaluminio3eixos",
                nome: "Bitrem furgão alumínio",
                descricao: "03 eixos 15350",
                imagens: ["..//images/furgao_aluminio/furgao_aluminio/semirreboque_furgao_aluminio_3_eixos_15350/img1.png",
                    "..//images/furgao_aluminio/furgao_aluminio/semirreboque_furgao_aluminio_3_eixos_15350/img2.png",
                    "..//images/furgao_aluminio/furgao_aluminio/semirreboque_furgao_aluminio_3_eixos_15350/img3.png",
                    "..//images/furgao_aluminio/furgao_aluminio/semirreboque_furgao_aluminio_3_eixos_15350/img4.png"],
                especificacoes: [],
                manual: "..//manuais/furgao_aluminio.pdf"
            },

            {
                id: "bitremaluminio3eixos_2",
                nome: "Bitrem furgão alumínio",
                descricao: "03 eixos 15350 distanciados",
                imagens: ["..//images/furgao_aluminio/furgao_aluminio/semirreboque_furgao_aluminio_3_eixos_distanciados_15350/img1.png",
                    "..//images/furgao_aluminio/furgao_aluminio/semirreboque_furgao_aluminio_3_eixos_distanciados_15350/img2.png",
                    "..//images/furgao_aluminio/furgao_aluminio/semirreboque_furgao_aluminio_3_eixos_distanciados_15350/img3.png",
                    "..//images/furgao_aluminio/furgao_aluminio/semirreboque_furgao_aluminio_3_eixos_distanciados_15350/img4.png"],
                especificacoes: [],
                manual: "..//manuais/furgao_aluminio.pdf"
            }
        ]
    },

    porta_conteiner: {
        titulo: "Porta Contêiner",
        descricao: "Implementos destinados ao transporte de contêineres.",
        modelos: [
             {
                id: "bitremconteiner",
                nome: "Bitrem porta contêiner",
                descricao: "12P + 12P deslizante",
                imagens: ["..//images/porta_conteiner/porta_conteiner/bitrenzao_porta_conteiner_12p+12p_deslizante/img1.png",
                    "..//images/porta_conteiner/porta_conteiner/bitrenzao_porta_conteiner_12p+12p_deslizante/img2.png",
                    "..//images/porta_conteiner/porta_conteiner/bitrenzao_porta_conteiner_12p+12p_deslizante/img3.png",
                    "..//images/porta_conteiner/porta_conteiner/bitrenzao_porta_conteiner_12p+12p_deslizante/img4.png"],
                especificacoes: [],
                manual: "..//manuais/porta_conteiner.pdf"
            },

            {
                id: "bitremconteiner3eixo",
                nome: "Bitrem porta contêiner",
                descricao: "03 eixos 4P 20 pés",
                imagens: ["..//images/porta_conteiner/porta_conteiner/semirreboque_porta_conteiner_3_eixos_4p_20_pes/img1.png",
                    "..//images/porta_conteiner/porta_conteiner/semirreboque_porta_conteiner_3_eixos_4p_20_pes/img2.png",
                    "..//images/porta_conteiner/porta_conteiner/semirreboque_porta_conteiner_3_eixos_4p_20_pes/img3.png",
                    "..//images/porta_conteiner/porta_conteiner/semirreboque_porta_conteiner_3_eixos_4p_20_pes/img4.png"],
                especificacoes: [],
                manual: "..//manuais/porta_conteiner.pdf"
            },

            {
                id: "bitremconteiner3eixofixa",
                nome: "Bitrem porta contêiner",
                descricao: "03 eixos 12P 40 pés plataforma fixa",
                imagens: ["..//images/porta_conteiner/porta_conteiner/semirreboque_porta_conteiner_3_eixos_12p_40_pes_plat_fixa/img1.png",
                    "..//images/porta_conteiner/porta_conteiner/semirreboque_porta_conteiner_3_eixos_12p_40_pes_plat_fixa/img2.png",
                    "..//images/porta_conteiner/porta_conteiner/semirreboque_porta_conteiner_3_eixos_12p_40_pes_plat_fixa/img3.png",
                    "..//images/porta_conteiner/porta_conteiner/semirreboque_porta_conteiner_3_eixos_12p_40_pes_plat_fixa/img4.png"],
                especificacoes: [],
                manual: "..//manuais/porta_conteiner.pdf"
            }
        ]
    },

    florestal: {
        titulo: "Florestal",
        descricao: "Implementos destinados ao transporte de cargas florestais.",
        modelos: [
             {
                id: "bitremflorestal",
                nome: "Bitrem florestal",
                descricao: "Plano 04 eixos 7500 + 7500 04 fueiros",
                imagens: ["..//images/florestal/florestal/bitrem_florestal_plano_4_eixos_7500+7500_4_fueiros/img1.png",
                    "..//images/florestal/florestal/bitrem_florestal_plano_4_eixos_7500+7500_4_fueiros/img2.png",
                    "..//images/florestal/florestal/bitrem_florestal_plano_4_eixos_7500+7500_4_fueiros/img3.png",
                    "..//images/florestal/florestal/bitrem_florestal_plano_4_eixos_7500+7500_4_fueiros/img4.png"],
                especificacoes: [],
                manual: "..//manuais/florestal.pdf"
            },

            {
                id: "bitremflorestal6eixos",
                nome: "Tritrem florestal",
                descricao: "06 eixos 03 fueiros",
                imagens: ["..//images/florestal/florestal/tritrem_florestal_6_eixos_03_fueiros/img1.png",
                    "..//images/florestal/florestal/tritrem_florestal_6_eixos_03_fueiros/img2.png",
                    "..//images/florestal/florestal/tritrem_florestal_6_eixos_03_fueiros/img3.png",
                    "..//images/florestal/florestal/tritrem_florestal_6_eixos_03_fueiros/img4.png"],
                especificacoes: [],
                manual: "..//manuais/florestal.pdf"
            }
        ]
    },

    carrega_tudo: {
        titulo: "Carrega Tudo",
        descricao: "Implementos destinados ao transporte de máquinas e cargas especiais.",
        modelos: [
             {
                id: "roboquedolly",
                nome: "Reboque carrega tudo dolly",
                descricao: "Dolly 2 eixos",
                imagens: ["..//images/carrega_tudo/carrega_tudo/reboque_dolly_carrega_tudo_2_eixos/img1.png",
                    "..//images/carrega_tudo/carrega_tudo/reboque_dolly_carrega_tudo_2_eixos/img2.png",
                    "..//images/carrega_tudo/carrega_tudo/reboque_dolly_carrega_tudo_2_eixos/img3.png",
                    "..//images/carrega_tudo/carrega_tudo/reboque_dolly_carrega_tudo_2_eixos/img4.png"
                ],
                especificacoes: [],
                manual: "..//manuais/carrega_tudo.pdf"
            },

            {
                id: "roboquedolly03eixos",
                nome: "Reboque carrega tudo",
                descricao: "03 eixos 7000X3000 rebaixado",
                imagens: ["..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_3_eixos_7000_x3000_plano/img1.png",
                    "..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_3_eixos_7000_x3000_plano/img2.png",
                    "..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_3_eixos_7000_x3000_plano/img3.png",
                    "..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_3_eixos_7000_x3000_plano/img4.png"
                ],
                especificacoes: [],
                manual: "..//manuais/carrega_tudo.pdf"
            },

            {
                id: "roboquerebaixado",
                nome: "Reboque carrega tudo",
                descricao: "03 eixos 7000X3000 rebaixado",
                imagens: ["..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_3_eixos_7000x3000_rebaixado/img1.png",
                    "..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_3_eixos_7000x3000_rebaixado/img2.png",
                    "..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_3_eixos_7000x3000_rebaixado/img3.png",
                    "..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_3_eixos_7000x3000_rebaixado/img4.png"
                ],
                especificacoes: [],
                manual: "..//manuais/carrega_tudo.pdf"
            },

            {
                id: "roboquecolheita",
                nome: "Reboque carrega tudo",
                descricao: "04 eixos junto colheitadeira",
                imagens: ["..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_4_eixos_juntos_colheitadeira/img1.png",
                    "..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_4_eixos_juntos_colheitadeira/img2.png",
                    "..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_4_eixos_juntos_colheitadeira/img3.png",
                    "..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_4_eixos_juntos_colheitadeira/img4.png"
                ],
                especificacoes: [],
                manual: "..//manuais/carrega_tudo.pdf"
            },

            {
                id: "roboquepescoco",
                nome: "Reboque carrega tudo",
                descricao: "04 eixos junto pescoço removível",
                imagens: ["..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_4_eixos_juntos_pescoco_removivel/img1.png",
                    "..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_4_eixos_juntos_pescoco_removivel/img2.png",
                    "..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_4_eixos_juntos_pescoco_removivel/img3.png",
                    "..//images/carrega_tudo/carrega_tudo/semirreboque_carrega_tudo_4_eixos_juntos_pescoco_removivel/img4.png"
                ],
                especificacoes: [],
                manual: "..//manuais/carrega_tudo.pdf"
            }
        ]
    }
};

