(() => {
  'use strict';

  // Fallback embedded snapshot so the repository also works seamlessly if opened locally via file://
  const EMBEDDED_CATALOG = {
  "updatedAt": "2026-12-03T13:54:37.679Z",
  "packs": [
    {
      "id": "rehabilitacion-integral",
      "file": "packs/rehabilitacion-integral.json",
      "name": "Rehabilitación Integral",
      "specialty": "Rehabilitación",
      "author": "Comunidad FichaAgil",
      "version": "1.0",
      "description": "Flujo completo para salas de rehabilitación APS: Sesión repetitiva, Ingreso (PTI + 0601001), Ingreso + Sesión en la misma atención (2 actividades), Consulta, Credencial de Discapacidad e IVADEC. Incluye exclusión automática de 0601001 al repetir sesiones.",
      "tags": [
        "Kinesiología",
        "Terapia Ocupacional",
        "Multi-actividad",
        "Excluye 0601001"
      ],
      "templateCount": 6,
      "snippetCount": 2,
      "templateNames": [
        "Sesión",
        "Ingreso",
        "Ingreso + Sesión",
        "Consulta",
        "Credencial Discap.",
        "Aplicación IVADEC"
      ]
    },
    {
      "id": "enfermeria-pscv",
      "file": "packs/enfermeria-pscv.json",
      "name": "Enfermería / Crónicos (PSCV)",
      "specialty": "Enfermería",
      "author": "Comunidad FichaAgil",
      "version": "1.0",
      "description": "Plantillas base para controles cardiovasculares (hereda CIE-10 e hipótesis del usuario), examen preventivo (EMPAM/EMPA) y curaciones puntuales. Recuerda calibrar las actividades a tu perfil de Enfermería con \"+ Leer de la ficha\".",
      "tags": [
        "PSCV",
        "EMPAM / EMPA",
        "Curaciones",
        "Crónicos"
      ],
      "templateCount": 3,
      "snippetCount": 2,
      "templateNames": [
        "Control PSCV",
        "EMPAM / EMPA",
        "Curación / Proc."
      ]
    },
    {
      "id": "salud-de-la-mujer",
      "file": "packs/salud-de-la-mujer.json",
      "name": "Matronería / Salud de la Mujer",
      "specialty": "Matronería",
      "author": "Comunidad FichaAgil",
      "version": "1.0",
      "description": "Pack agrupado para matronas en APS: Ingreso Prenatal (con Exámenes complementarios precargados), Control Prenatal y Control Ginecológico / PAP. Calibra tus actividades propias en 1 clic con \"+ Leer de la ficha\".",
      "tags": [
        "Matronería",
        "Prenatal",
        "PAP / Ginecología",
        "Ex. Complementarios"
      ],
      "templateCount": 3,
      "snippetCount": 1,
      "templateNames": [
        "Ingreso Prenatal",
        "Control Prenatal",
        "Control Gine / PAP"
      ]
    },
    {
      "id": "procedimientos-puntuales",
      "file": "packs/procedimientos-puntuales.json",
      "name": "Atenciones Puntuales (sin memoria)",
      "specialty": "Procedimientos puntuales",
      "author": "Comunidad FichaAgil",
      "version": "1.0",
      "description": "Ideal para box de procedimientos o certificaciones donde no necesitas heredar historial de pacientes: Credencial de Discapacidad, Aplicación IVADEC y plantilla base de procedimiento rápido.",
      "tags": [
        "Puntual",
        "Sin memoria",
        "IVADEC",
        "Certificaciones"
      ],
      "templateCount": 3,
      "snippetCount": 0,
      "templateNames": [
        "Credencial Discap.",
        "Aplicación IVADEC",
        "Procedimiento Rápido"
      ]
    }
  ]
};
  const EMBEDDED_PACKS = {
  "rehabilitacion-integral": {
    "format": "fichaagil_template_pack_v2",
    "packName": "Rehabilitación Integral",
    "exportedAt": "2026-12-03T13:54:37.678Z",
    "templates": [
      {
        "id": "tpl_rehab_sesion",
        "name": "Sesión",
        "subtitle": "Repite usuario",
        "category": "Rehabilitación",
        "color": "teal",
        "updatesPatientMemory": true,
        "countAsSession": true,
        "rules": {
          "hipotesis": {
            "mode": "inherit_patient",
            "fixedValue": ""
          },
          "diagnosticos": {
            "mode": "inherit_patient",
            "fixedList": []
          },
          "procedimientos": {
            "mode": "inherit_patient",
            "fixedList": [],
            "excludeCodes": [
              "0601001"
            ]
          },
          "observaciones": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenesCompl": {
            "mode": "none",
            "fixedValue": ""
          },
          "anamnesis": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenFisico": {
            "mode": "none",
            "fixedValue": ""
          },
          "tratamiento": {
            "mode": "inherit_patient",
            "fixedValue": ""
          },
          "actividad": {
            "enabled": true,
            "tipoId": "41",
            "tipoText": "SESIONES",
            "actividadId": "",
            "actividadText": "SESIONES DE REHABILITACION",
            "subactividadId": "",
            "subactividadText": "SESION DE REHABILITACION INDIVIDUAL"
          },
          "actividades": [
            {
              "tipoId": "41",
              "tipoText": "SESIONES",
              "actividadId": "",
              "actividadText": "SESIONES DE REHABILITACION",
              "subactividadId": "",
              "subactividadText": "SESION DE REHABILITACION INDIVIDUAL"
            }
          ],
          "accionATomar": {
            "enabled": true,
            "accionId": "18",
            "accionText": "EN TRATAMIENTO MISMO PROFESIONAL"
          }
        }
      },
      {
        "id": "tpl_rehab_ingreso",
        "name": "Ingreso",
        "subtitle": "PTI + 0601001",
        "category": "Rehabilitación",
        "color": "teal",
        "updatesPatientMemory": true,
        "countAsSession": false,
        "rules": {
          "hipotesis": {
            "mode": "none",
            "fixedValue": ""
          },
          "diagnosticos": {
            "mode": "none",
            "fixedList": []
          },
          "procedimientos": {
            "mode": "fixed",
            "fixedList": [
              {
                "codigo": "0601001",
                "prest_agrup_id": "",
                "glosa": ""
              }
            ],
            "excludeCodes": []
          },
          "observaciones": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenesCompl": {
            "mode": "none",
            "fixedValue": ""
          },
          "anamnesis": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenFisico": {
            "mode": "none",
            "fixedValue": ""
          },
          "tratamiento": {
            "mode": "fixed",
            "fixedValue": "Se realiza ingreso a Sala de Rehabilitación Integral. Se acuerda Plan de Tratamiento Integral (PTI), objetivos funcionales y frecuencia de sesiones."
          },
          "actividad": {
            "enabled": true,
            "tipoId": "23",
            "tipoText": "INGRESO",
            "actividadId": "",
            "actividadText": "INGRESO",
            "subactividadId": "",
            "subactividadText": "INGRESO INTEGRAL"
          },
          "actividades": [
            {
              "tipoId": "23",
              "tipoText": "INGRESO",
              "actividadId": "",
              "actividadText": "INGRESO",
              "subactividadId": "",
              "subactividadText": "INGRESO INTEGRAL"
            }
          ],
          "accionATomar": {
            "enabled": true,
            "accionId": "18",
            "accionText": "EN TRATAMIENTO MISMO PROFESIONAL"
          }
        }
      },
      {
        "id": "tpl_rehab_ingreso_sesion",
        "name": "Ingreso + Sesión",
        "subtitle": "2 actividades juntas",
        "category": "Rehabilitación",
        "color": "teal",
        "updatesPatientMemory": true,
        "countAsSession": true,
        "rules": {
          "hipotesis": {
            "mode": "none",
            "fixedValue": ""
          },
          "diagnosticos": {
            "mode": "none",
            "fixedList": []
          },
          "procedimientos": {
            "mode": "fixed",
            "fixedList": [
              {
                "codigo": "0601001",
                "prest_agrup_id": "",
                "glosa": ""
              }
            ],
            "excludeCodes": []
          },
          "observaciones": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenesCompl": {
            "mode": "none",
            "fixedValue": ""
          },
          "anamnesis": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenFisico": {
            "mode": "none",
            "fixedValue": ""
          },
          "tratamiento": {
            "mode": "fixed",
            "fixedValue": "Se realiza ingreso a Sala de Rehabilitación Integral con acuerdo de PTI e inicio inmediato de primera sesión terapéutica."
          },
          "actividad": {
            "enabled": true,
            "tipoId": "23",
            "tipoText": "INGRESO",
            "actividadId": "",
            "actividadText": "INGRESO",
            "subactividadId": "",
            "subactividadText": "INGRESO INTEGRAL"
          },
          "actividades": [
            {
              "tipoId": "23",
              "tipoText": "INGRESO",
              "actividadId": "",
              "actividadText": "INGRESO",
              "subactividadId": "",
              "subactividadText": "INGRESO INTEGRAL"
            },
            {
              "tipoId": "41",
              "tipoText": "SESIONES",
              "actividadId": "",
              "actividadText": "SESIONES DE REHABILITACION",
              "subactividadId": "",
              "subactividadText": "SESION DE REHABILITACION INDIVIDUAL"
            }
          ],
          "accionATomar": {
            "enabled": true,
            "accionId": "18",
            "accionText": "EN TRATAMIENTO MISMO PROFESIONAL"
          }
        }
      },
      {
        "id": "tpl_rehab_consulta",
        "name": "Consulta",
        "subtitle": "Control / Reeval.",
        "category": "Rehabilitación",
        "color": "slate",
        "updatesPatientMemory": true,
        "countAsSession": false,
        "rules": {
          "hipotesis": {
            "mode": "inherit_patient",
            "fixedValue": ""
          },
          "diagnosticos": {
            "mode": "inherit_patient",
            "fixedList": []
          },
          "procedimientos": {
            "mode": "none",
            "fixedList": [],
            "excludeCodes": []
          },
          "observaciones": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenesCompl": {
            "mode": "none",
            "fixedValue": ""
          },
          "anamnesis": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenFisico": {
            "mode": "none",
            "fixedValue": ""
          },
          "tratamiento": {
            "mode": "none",
            "fixedValue": ""
          },
          "actividad": {
            "enabled": true,
            "tipoId": "7",
            "tipoText": "CONSULTA",
            "actividadId": "",
            "actividadText": "CONSULTA",
            "subactividadId": "",
            "subactividadText": "CONSULTA DE REHABILITACION"
          },
          "actividades": [
            {
              "tipoId": "7",
              "tipoText": "CONSULTA",
              "actividadId": "",
              "actividadText": "CONSULTA",
              "subactividadId": "",
              "subactividadText": "CONSULTA DE REHABILITACION"
            }
          ],
          "accionATomar": {
            "enabled": true,
            "accionId": "18",
            "accionText": "EN TRATAMIENTO MISMO PROFESIONAL"
          }
        }
      },
      {
        "id": "tpl_rehab_credencial",
        "name": "Credencial Discap.",
        "subtitle": "Puntual (Z736)",
        "category": "Rehabilitación",
        "color": "indigo",
        "updatesPatientMemory": false,
        "countAsSession": false,
        "rules": {
          "hipotesis": {
            "mode": "fixed",
            "fixedValue": "Trámite credencial de discapacidad"
          },
          "diagnosticos": {
            "mode": "fixed",
            "fixedList": [
              {
                "codigo": "Z736",
                "diagnostico_id": "",
                "glosa": ""
              }
            ]
          },
          "procedimientos": {
            "mode": "none",
            "fixedList": [],
            "excludeCodes": []
          },
          "observaciones": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenesCompl": {
            "mode": "none",
            "fixedValue": ""
          },
          "anamnesis": {
            "mode": "fixed",
            "fixedValue": "Usuario asiste para trámite de credencial de discapacidad."
          },
          "examenFisico": {
            "mode": "none",
            "fixedValue": ""
          },
          "tratamiento": {
            "mode": "fixed",
            "fixedValue": "Se realiza orientación y entrega de documentación requerida para trámite de credencial de discapacidad."
          },
          "actividad": {
            "enabled": true,
            "tipoId": "7",
            "tipoText": "CONSULTA",
            "actividadId": "",
            "actividadText": "CONSULTA",
            "subactividadId": "",
            "subactividadText": "CONSULTA DE REHABILITACION"
          },
          "actividades": [
            {
              "tipoId": "7",
              "tipoText": "CONSULTA",
              "actividadId": "",
              "actividadText": "CONSULTA",
              "subactividadId": "",
              "subactividadText": "CONSULTA DE REHABILITACION"
            }
          ],
          "accionATomar": {
            "enabled": true,
            "accionId": "8",
            "accionText": "ALTA PROFESIONAL NO MEDICO"
          }
        }
      },
      {
        "id": "tpl_rehab_ivadec",
        "name": "Aplicación IVADEC",
        "subtitle": "Puntual (Z736)",
        "category": "Rehabilitación",
        "color": "indigo",
        "updatesPatientMemory": false,
        "countAsSession": false,
        "rules": {
          "hipotesis": {
            "mode": "fixed",
            "fixedValue": "Aplicación IVADEC"
          },
          "diagnosticos": {
            "mode": "fixed",
            "fixedList": [
              {
                "codigo": "Z736",
                "diagnostico_id": "",
                "glosa": ""
              }
            ]
          },
          "procedimientos": {
            "mode": "none",
            "fixedList": [],
            "excludeCodes": []
          },
          "observaciones": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenesCompl": {
            "mode": "none",
            "fixedValue": ""
          },
          "anamnesis": {
            "mode": "fixed",
            "fixedValue": "Se aplica instrumento de valoración de desempeño en comunidad (IVADEC) para trámite de credencial de discapacidad."
          },
          "examenFisico": {
            "mode": "none",
            "fixedValue": ""
          },
          "tratamiento": {
            "mode": "fixed",
            "fixedValue": "Se realiza aplicación completa de IVADEC y se registra documentación correspondiente para envío a COMPIN."
          },
          "actividad": {
            "enabled": true,
            "tipoId": "7",
            "tipoText": "CONSULTA",
            "actividadId": "",
            "actividadText": "CONSULTA",
            "subactividadId": "",
            "subactividadText": "CONSULTA DE REHABILITACION"
          },
          "actividades": [
            {
              "tipoId": "7",
              "tipoText": "CONSULTA",
              "actividadId": "",
              "actividadText": "CONSULTA",
              "subactividadId": "",
              "subactividadText": "CONSULTA DE REHABILITACION"
            }
          ],
          "accionATomar": {
            "enabled": true,
            "accionId": "8",
            "accionText": "ALTA PROFESIONAL NO MEDICO"
          }
        }
      }
    ],
    "snippets": [
      {
        "id": "snip_rehab_tol",
        "title": "Buena tolerancia",
        "targetId": "anamnesis_aps",
        "text": "Usuario refiere buena tolerancia a la sesión anterior, sin dolor residual posterior al ejercicio."
      },
      {
        "id": "snip_rehab_pauta",
        "title": "Pauta domiciliaria",
        "targetId": "tratamiento_aps",
        "text": "Se refuerza pauta de ejercicios domiciliarios y medidas de protección articular. Próxima sesión según agenda."
      }
    ],
    "config": {
      "excludedRepeatFonasa": [
        "0601001"
      ],
      "frequentFonasa": [
        "0601001"
      ]
    }
  },
  "enfermeria-pscv": {
    "format": "fichaagil_template_pack_v2",
    "packName": "Enfermería / Crónicos (PSCV)",
    "exportedAt": "2026-12-03T13:54:37.678Z",
    "templates": [
      {
        "id": "tpl_enf_pscv",
        "name": "Control PSCV",
        "subtitle": "Hereda CIE-10",
        "category": "Enfermería PSCV",
        "color": "teal",
        "updatesPatientMemory": true,
        "countAsSession": false,
        "rules": {
          "hipotesis": {
            "mode": "inherit_patient",
            "fixedValue": ""
          },
          "diagnosticos": {
            "mode": "inherit_patient",
            "fixedList": []
          },
          "procedimientos": {
            "mode": "none",
            "fixedList": [],
            "excludeCodes": []
          },
          "observaciones": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenesCompl": {
            "mode": "fixed",
            "fixedValue": "Se revisan/solicitan exámenes de control PSCV según vigencia (perfil lipídico, glicemia/HbA1c, creatinina/VFG, RAC)."
          },
          "anamnesis": {
            "mode": "fixed",
            "fixedValue": "Asiste a control de Programa de Salud Cardiovascular (PSCV). Refiere adherencia a tratamiento farmacológico y medidas no farmacológicas."
          },
          "examenFisico": {
            "mode": "fixed",
            "fixedValue": "PA: ___/___ mmHg | FC: ___ lpm | Peso: ___ kg | Talla: ___ m | IMC: ___ | CC: ___ cm | Evaluación pie diabético: ___."
          },
          "tratamiento": {
            "mode": "fixed",
            "fixedValue": "Se educa en alimentación saludable, actividad física y adherencia farmacológica. Se acuerda próximo control."
          },
          "actividad": {
            "enabled": false,
            "tipoId": "",
            "tipoText": "",
            "actividadId": "",
            "actividadText": "",
            "subactividadId": "",
            "subactividadText": ""
          },
          "actividades": [],
          "accionATomar": {
            "enabled": true,
            "accionId": "12",
            "accionText": "CONTROL DE PROGRAMA"
          }
        }
      },
      {
        "id": "tpl_enf_empam",
        "name": "EMPAM / EMPA",
        "subtitle": "Preventivo puntual",
        "category": "Enfermería PSCV",
        "color": "indigo",
        "updatesPatientMemory": false,
        "countAsSession": false,
        "rules": {
          "hipotesis": {
            "mode": "fixed",
            "fixedValue": "Examen de medicina preventiva"
          },
          "diagnosticos": {
            "mode": "fixed",
            "fixedList": [
              {
                "codigo": "Z000",
                "diagnostico_id": "",
                "glosa": ""
              }
            ]
          },
          "procedimientos": {
            "mode": "none",
            "fixedList": [],
            "excludeCodes": []
          },
          "observaciones": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenesCompl": {
            "mode": "none",
            "fixedValue": ""
          },
          "anamnesis": {
            "mode": "fixed",
            "fixedValue": "Usuario asiste para realización de Examen de Medicina Preventiva (EMPA/EMPAM)."
          },
          "examenFisico": {
            "mode": "none",
            "fixedValue": ""
          },
          "tratamiento": {
            "mode": "fixed",
            "fixedValue": "Se aplican pautas preventivas correspondientes, consejería breve y entrega de indicaciones."
          },
          "actividad": {
            "enabled": false,
            "tipoId": "",
            "tipoText": "",
            "actividadId": "",
            "actividadText": "",
            "subactividadId": "",
            "subactividadText": ""
          },
          "actividades": [],
          "accionATomar": {
            "enabled": true,
            "accionId": "15",
            "accionText": "CONTROL INTEGRAL"
          }
        }
      },
      {
        "id": "tpl_enf_curacion",
        "name": "Curación / Proc.",
        "subtitle": "Procedimiento",
        "category": "Enfermería PSCV",
        "color": "amber",
        "updatesPatientMemory": false,
        "countAsSession": false,
        "rules": {
          "hipotesis": {
            "mode": "none",
            "fixedValue": ""
          },
          "diagnosticos": {
            "mode": "none",
            "fixedList": []
          },
          "procedimientos": {
            "mode": "none",
            "fixedList": [],
            "excludeCodes": []
          },
          "observaciones": {
            "mode": "fixed",
            "fixedValue": "Se realiza curación con técnica aséptica, lavado con suero fisiológico y cobertura según evolución."
          },
          "examenesCompl": {
            "mode": "none",
            "fixedValue": ""
          },
          "anamnesis": {
            "mode": "fixed",
            "fixedValue": "Asiste a curación programada. Sin signos sistémicos de infección."
          },
          "examenFisico": {
            "mode": "none",
            "fixedValue": ""
          },
          "tratamiento": {
            "mode": "fixed",
            "fixedValue": "Mantener apósito limpio y seco. Consultar ante signos de alarma (eritema, calor local, secreción purulenta o fiebre)."
          },
          "actividad": {
            "enabled": false,
            "tipoId": "",
            "tipoText": "",
            "actividadId": "",
            "actividadText": "",
            "subactividadId": "",
            "subactividadText": ""
          },
          "actividades": [],
          "accionATomar": {
            "enabled": true,
            "accionId": "18",
            "accionText": "EN TRATAMIENTO MISMO PROFESIONAL"
          }
        }
      }
    ],
    "snippets": [
      {
        "id": "snip_enf_pie",
        "title": "Pie diabético sin lesiones",
        "targetId": "examen_fisico_aps",
        "text": "Evaluación de pies: piel indemne, pulsos pedios presentes bilaterales, sensibilidad conservada al monofilamento, sin lesiones activas."
      },
      {
        "id": "snip_enf_alarma",
        "title": "Signos de alarma",
        "targetId": "tratamiento_aps",
        "text": "Se indican signos de alarma y se refuerza consulta oportuna en SAPU/CESFAM en caso de descompensación."
      }
    ]
  },
  "salud-de-la-mujer": {
    "format": "fichaagil_template_pack_v2",
    "packName": "Salud de la Mujer",
    "exportedAt": "2026-12-03T13:54:37.678Z",
    "templates": [
      {
        "id": "tpl_mat_ing_prenatal",
        "name": "Ingreso Prenatal",
        "subtitle": "Primera atención",
        "category": "Salud de la Mujer",
        "color": "teal",
        "updatesPatientMemory": true,
        "countAsSession": false,
        "rules": {
          "hipotesis": {
            "mode": "fixed",
            "fixedValue": "Supervisión de embarazo normal"
          },
          "diagnosticos": {
            "mode": "fixed",
            "fixedList": [
              {
                "codigo": "Z340",
                "diagnostico_id": "",
                "glosa": ""
              }
            ]
          },
          "procedimientos": {
            "mode": "none",
            "fixedList": [],
            "excludeCodes": []
          },
          "observaciones": {
            "mode": "fixed",
            "fixedValue": "Se entrega agenda de salud de la mujer y educación sobre signos de alarma del primer trimestre."
          },
          "examenesCompl": {
            "mode": "fixed",
            "fixedValue": "Se solicitan exámenes de ingreso prenatal: hemograma, grupo/Rh, glicemia, VDRL, VIH, HBsAg, orina completa, urocultivo y ecografía obstétrica."
          },
          "anamnesis": {
            "mode": "fixed",
            "fixedValue": "Usuaria acude a ingreso de control prenatal. FUR: __/__/____ · EG: ___ semanas."
          },
          "examenFisico": {
            "mode": "fixed",
            "fixedValue": "PA: ___/___ mmHg | Peso: ___ kg | Talla: ___ m | IMC: ___ | Estado nutricional: ___."
          },
          "tratamiento": {
            "mode": "fixed",
            "fixedValue": "Suplementación según norma ministerial, educación en alimentación saludable y citación a próximo control prenatal."
          },
          "actividad": {
            "enabled": false,
            "tipoId": "",
            "tipoText": "",
            "actividadId": "",
            "actividadText": "",
            "subactividadId": "",
            "subactividadText": ""
          },
          "actividades": [],
          "accionATomar": {
            "enabled": true,
            "accionId": "12",
            "accionText": "CONTROL DE PROGRAMA"
          }
        }
      },
      {
        "id": "tpl_mat_ctrl_prenatal",
        "name": "Control Prenatal",
        "subtitle": "Seguimiento",
        "category": "Salud de la Mujer",
        "color": "teal",
        "updatesPatientMemory": true,
        "countAsSession": false,
        "rules": {
          "hipotesis": {
            "mode": "inherit_patient",
            "fixedValue": ""
          },
          "diagnosticos": {
            "mode": "inherit_patient",
            "fixedList": []
          },
          "procedimientos": {
            "mode": "none",
            "fixedList": [],
            "excludeCodes": []
          },
          "observaciones": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenesCompl": {
            "mode": "none",
            "fixedValue": ""
          },
          "anamnesis": {
            "mode": "fixed",
            "fixedValue": "Usuaria asiste a control prenatal. Movimientos fetales presentes, sin pérdidas ni síntomas de alarma."
          },
          "examenFisico": {
            "mode": "fixed",
            "fixedValue": "PA: ___/___ mmHg | Peso: ___ kg | AU: ___ cm | LCF: ___ lpm | Presentación: ___."
          },
          "tratamiento": {
            "mode": "fixed",
            "fixedValue": "Se revisan exámenes, se refuerzan signos de alarma obstétricos y se acuerda próximo control."
          },
          "actividad": {
            "enabled": false,
            "tipoId": "",
            "tipoText": "",
            "actividadId": "",
            "actividadText": "",
            "subactividadId": "",
            "subactividadText": ""
          },
          "actividades": [],
          "accionATomar": {
            "enabled": true,
            "accionId": "12",
            "accionText": "CONTROL DE PROGRAMA"
          }
        }
      },
      {
        "id": "tpl_mat_gine_pap",
        "name": "Control Gine / PAP",
        "subtitle": "Preventivo puntual",
        "category": "Salud de la Mujer",
        "color": "indigo",
        "updatesPatientMemory": false,
        "countAsSession": false,
        "rules": {
          "hipotesis": {
            "mode": "none",
            "fixedValue": ""
          },
          "diagnosticos": {
            "mode": "none",
            "fixedList": []
          },
          "procedimientos": {
            "mode": "none",
            "fixedList": [],
            "excludeCodes": []
          },
          "observaciones": {
            "mode": "fixed",
            "fixedValue": "Toma de muestra citológica cervical (PAP) sin incidentes. Muestra rotulada y enviada a laboratorio."
          },
          "examenesCompl": {
            "mode": "none",
            "fixedValue": ""
          },
          "anamnesis": {
            "mode": "fixed",
            "fixedValue": "Usuaria asiste a control ginecológico preventivo / toma de PAP."
          },
          "examenFisico": {
            "mode": "none",
            "fixedValue": ""
          },
          "tratamiento": {
            "mode": "fixed",
            "fixedValue": "Se informa plazo y modalidad de entrega de resultados. Consejería en salud sexual y reproductiva."
          },
          "actividad": {
            "enabled": false,
            "tipoId": "",
            "tipoText": "",
            "actividadId": "",
            "actividadText": "",
            "subactividadId": "",
            "subactividadText": ""
          },
          "actividades": [],
          "accionATomar": {
            "enabled": true,
            "accionId": "12",
            "accionText": "CONTROL DE PROGRAMA"
          }
        }
      }
    ],
    "snippets": [
      {
        "id": "snip_mat_alarma",
        "title": "Signos de alarma obstétricos",
        "targetId": "tratamiento_aps",
        "text": "Se educa en signos de alarma obstétricos: sangrado vaginal, pérdida de líquido, contracciones frecuentes, cefalea intensa, fotopsias o disminución de movimientos fetales."
      }
    ]
  },
  "procedimientos-puntuales": {
    "format": "fichaagil_template_pack_v2",
    "packName": "Atenciones puntuales",
    "exportedAt": "2026-12-03T13:54:37.678Z",
    "templates": [
      {
        "id": "tpl_punt_credencial",
        "name": "Credencial Discap.",
        "subtitle": "Puntual (Z736)",
        "category": "Atenciones puntuales",
        "color": "indigo",
        "updatesPatientMemory": false,
        "countAsSession": false,
        "rules": {
          "hipotesis": {
            "mode": "fixed",
            "fixedValue": "Trámite credencial de discapacidad"
          },
          "diagnosticos": {
            "mode": "fixed",
            "fixedList": [
              {
                "codigo": "Z736",
                "diagnostico_id": "",
                "glosa": ""
              }
            ]
          },
          "procedimientos": {
            "mode": "none",
            "fixedList": [],
            "excludeCodes": []
          },
          "observaciones": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenesCompl": {
            "mode": "none",
            "fixedValue": ""
          },
          "anamnesis": {
            "mode": "fixed",
            "fixedValue": "Usuario asiste para trámite de credencial de discapacidad."
          },
          "examenFisico": {
            "mode": "none",
            "fixedValue": ""
          },
          "tratamiento": {
            "mode": "fixed",
            "fixedValue": "Se realiza orientación y entrega de documentación requerida para trámite de credencial de discapacidad."
          },
          "actividad": {
            "enabled": false,
            "tipoId": "",
            "tipoText": "",
            "actividadId": "",
            "actividadText": "",
            "subactividadId": "",
            "subactividadText": ""
          },
          "actividades": [],
          "accionATomar": {
            "enabled": true,
            "accionId": "8",
            "accionText": "ALTA PROFESIONAL NO MEDICO"
          }
        }
      },
      {
        "id": "tpl_punt_ivadec",
        "name": "Aplicación IVADEC",
        "subtitle": "Puntual (Z736)",
        "category": "Atenciones puntuales",
        "color": "indigo",
        "updatesPatientMemory": false,
        "countAsSession": false,
        "rules": {
          "hipotesis": {
            "mode": "fixed",
            "fixedValue": "Aplicación IVADEC"
          },
          "diagnosticos": {
            "mode": "fixed",
            "fixedList": [
              {
                "codigo": "Z736",
                "diagnostico_id": "",
                "glosa": ""
              }
            ]
          },
          "procedimientos": {
            "mode": "none",
            "fixedList": [],
            "excludeCodes": []
          },
          "observaciones": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenesCompl": {
            "mode": "none",
            "fixedValue": ""
          },
          "anamnesis": {
            "mode": "fixed",
            "fixedValue": "Se aplica instrumento de valoración de desempeño en comunidad (IVADEC) para trámite de credencial de discapacidad."
          },
          "examenFisico": {
            "mode": "none",
            "fixedValue": ""
          },
          "tratamiento": {
            "mode": "fixed",
            "fixedValue": "Se realiza aplicación completa de IVADEC y se registra documentación correspondiente para envío a COMPIN."
          },
          "actividad": {
            "enabled": false,
            "tipoId": "",
            "tipoText": "",
            "actividadId": "",
            "actividadText": "",
            "subactividadId": "",
            "subactividadText": ""
          },
          "actividades": [],
          "accionATomar": {
            "enabled": true,
            "accionId": "8",
            "accionText": "ALTA PROFESIONAL NO MEDICO"
          }
        }
      },
      {
        "id": "tpl_punt_proc_rapido",
        "name": "Procedimiento Rápido",
        "subtitle": "Base personalizable",
        "category": "Atenciones puntuales",
        "color": "amber",
        "updatesPatientMemory": false,
        "countAsSession": false,
        "rules": {
          "hipotesis": {
            "mode": "none",
            "fixedValue": ""
          },
          "diagnosticos": {
            "mode": "none",
            "fixedList": []
          },
          "procedimientos": {
            "mode": "none",
            "fixedList": [],
            "excludeCodes": []
          },
          "observaciones": {
            "mode": "fixed",
            "fixedValue": "Procedimiento realizado sin incidentes, paciente tolera adecuadamente."
          },
          "examenesCompl": {
            "mode": "none",
            "fixedValue": ""
          },
          "anamnesis": {
            "mode": "none",
            "fixedValue": ""
          },
          "examenFisico": {
            "mode": "none",
            "fixedValue": ""
          },
          "tratamiento": {
            "mode": "fixed",
            "fixedValue": "Indicaciones posteriores entregadas por escrito. Consultar ante signos de alarma."
          },
          "actividad": {
            "enabled": false,
            "tipoId": "",
            "tipoText": "",
            "actividadId": "",
            "actividadText": "",
            "subactividadId": "",
            "subactividadText": ""
          },
          "actividades": [],
          "accionATomar": {
            "enabled": true,
            "accionId": "8",
            "accionText": "ALTA PROFESIONAL NO MEDICO"
          }
        }
      }
    ],
    "snippets": []
  }
};

  const DEMO_PRESETS = {
    rehab: {
      hipotesis: 'Lumbago mecánico en evolución',
      cie10: ['M54.5'],
      actividades: ['INGRESO › INGRESO INTEGRAL', 'SESIONES › SESION DE REHABILITACION INDIVIDUAL'],
      fonasa: ['0601001'],
      tratamiento: 'Ingreso a Sala de Rehabilitación con acuerdo de PTI e inicio de primera sesión terapéutica.',
      accion: 'EN TRATAMIENTO MISMO PROFESIONAL'
    },
    mujer: {
      hipotesis: 'Supervisión de embarazo normal',
      cie10: ['Z34.0'],
      actividades: ['INGRESO PRENATAL (calibrado a tu perfil)'],
      observaciones: 'Se entrega agenda de salud de la mujer y educación sobre signos de alarma.',
      examenes: 'Hemograma, grupo/Rh, glicemia, VDRL, VIH, HBsAg, orina completa, urocultivo y eco obstétrica.',
      tratamiento: 'Suplementación según norma ministerial y citación a próximo control prenatal.',
      accion: 'CONTROL DE PROGRAMA'
    },
    pscv: {
      hipotesis: 'Heredada de última atención (hace 3 meses): HTA + DM2',
      cie10: ['I10', 'E11'],
      actividades: ['CONTROL PSCV (calibrado a tu perfil)'],
      examenes: 'Revisión/solicitud perfil lipídico, HbA1c, creatinina/VFG y RAC según vigencia.',
      tratamiento: 'Educación en alimentación saludable, actividad física y adherencia farmacológica.',
      accion: 'CONTROL DE PROGRAMA'
    }
  };

  const TUTORIAL_STEPS = [
    {
      title: '1. Instala FichaAgil gratis en tu navegador',
      desc: 'FichaAgil funciona en Google Chrome y Microsoft Edge con el permiso mínimo indispensable (almacenamiento local/sync) y sin registro ni suscripciones.',
      items: [
        'Instala la extensión desde Chrome Web Store o Microsoft Edge Add-ons (o en Modo desarrollador si estás probando el archivo .zip).',
        'Abre una ficha de atención en RAS Valdivia: verás aparecer la ventana flotante movible de FichaAgil.',
        'Puedes arrastrarla desde su cabecera (⋮⋮) o cambiarla de lado (⇄) para que nunca tape tus campos.'
      ],
      tip: 'Al abrirla por primera vez, tu repositorio parte 100% limpio para que tú decidas qué plantillas grabar o qué Pack descargar.'
    },
    {
      title: '2. Graba una atención real como Plantilla en 1 clic',
      desc: 'No necesitas configurar campos técnicos manualmente: llena una ficha real en RAS tal como la haces siempre y deja que FichaAgil la lea completa.',
      items: [
        'Completa en RAS los textos que quieras reutilizar: Anamnesis, Examen físico, Hipótesis, CIE-10, Actividades, Observaciones (Procedimientos), FONASA, Exámenes complementarios, Tratamiento y Acción a tomar.',
        'Abre la pestaña Plantillas en FichaAgil y presiona ● Grabar ficha actual como Plantilla.',
        'Revisa el resumen verde "Detectado de la ficha actual", ponle un Nombre (ej. Control Prenatal), asigna su Pack / Grupo y elige qué campos quedan como Texto fijo o Heredar del usuario.'
      ],
      tip: 'Nunca se guardan datos personales del paciente dentro de una plantilla: solo se capturan textos genéricos, códigos y reglas.'
    },
    {
      title: '3. Agrupa en Packs y usa múltiples actividades juntas',
      desc: 'Cada profesional tiene flujos distintos: agrupa tus botones por programa y combina varias actividades en una sola atención cuando lo necesites.',
      items: [
        'Asigna el mismo Pack / Grupo (ej. Salud de la Mujer, Enfermería PSCV o Rehabilitación) para ver tus botones en carpetas desplegables ordenadas.',
        '¿Tu atención lleva 2 o más actividades (ej. Ingreso + Sesión o Control + Consejería)? Agrégalas en RAS antes de grabar, o usa el botón + Leer de la ficha dentro del editor para ir sumando actividades a la misma plantilla.',
        'Al aplicar la plantilla, FichaAgil agrega cada actividad en orden, esperando las cargas de RAS y verificando que queden en la grilla.'
      ],
      tip: 'Si marcas una plantilla como "Puntual" (desmarcando "Recordar/actualizar memoria del usuario"), esa atención no sobrescribirá el historial habitual del paciente.'
    },
    {
      title: '4. Importa un Pack del Repositorio (o comparte el tuyo)',
      desc: 'En la sección Repositorio de Packs de esta página puedes inspeccionar y descargar packs listos en formato .json.',
      items: [
        'Haz clic en Vista previa para revisar las plantillas de un Pack y luego pulsa Descargar Pack (.json).',
        'En FichaAgil, ve a Plantillas → Importar Pack (o directamente desde la tarjeta de bienvenida) y selecciona el archivo descargado.',
        'Como las actividades en RAS dependen de tu perfil profesional, si un Pack comunitario trae actividades referenciales, edita la plantilla y pulsa + Leer de la ficha una vez para calibrarlas a tu sesión.'
      ],
      tip: 'Desde Plantillas también tienes un botón Exportar por cada Pack para compartir tu propio protocolo con colegas de tu CESFAM.'
    },
    {
      title: '5. Textos rápidos, memoria opcional, Nube y PIN local',
      desc: 'Trabaja con la misma comodidad en el CESFAM y en tu casa, cuidando siempre la privacidad en computadores compartidos.',
      items: [
        'En Textos rápidos guarda frases frecuentes (ej. signos de alarma, examen físico normal) e insértalas directo donde esté tu cursor.',
        'En Config puedes activar o desactivar la memoria local de pacientes: si está activa, recuerda la fecha y el tiempo transcurrido desde la última atención, sin imponer intervalos fijos de control.',
        'Con tu sesión de Chrome/Edge activa, tus plantillas y textos se sincronizan solos en tu casa (☁), mientras que pacientes y PIN (SHA-256) quedan 100% en tu PC local.'
      ],
      tip: 'Si compartes el box con otros profesionales, activa un PIN de 4 a 6 dígitos en Config y usa el candado 🔒 al levantarte.'
    }
  ];

  const state = {
    catalog: [],
    packCache: new Map(),
    specialty: 'Todos',
    search: '',
    activeStep: 0,
    activeDemo: 'rehab',
    modalPackId: null
  };

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function norm(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3000);
  }

  // --- Hero Live Demo ---
  function renderHeroDemo() {
    const data = DEMO_PRESETS[state.activeDemo] || DEMO_PRESETS.rehab;
    const out = document.getElementById('hero-demo-output');
    if (!out) return;

    const rows = [
      { key: 'Hipótesis', val: esc(data.hipotesis) },
      {
        key: 'CIE-10',
        val: '<div class="demo-chip-list">' + data.cie10.map(c => '<span class="demo-chip">' + esc(c) + '</span>').join('') + '</div>'
      },
      {
        key: 'Actividades',
        val: '<div class="demo-chip-list">' + data.actividades.map(a => '<span class="demo-chip">' + esc(a) + '</span>').join('') + '</div>'
      }
    ];
    if (data.observaciones) rows.push({ key: 'Observaciones', val: esc(data.observaciones) });
    if (data.fonasa) {
      rows.push({
        key: 'FONASA',
        val: '<div class="demo-chip-list">' + data.fonasa.map(f => '<span class="demo-chip">' + esc(f) + '</span>').join('') + '</div>'
      });
    }
    if (data.examenes) rows.push({ key: 'Ex. compl.', val: esc(data.examenes) });
    rows.push({ key: 'Tratamiento', val: esc(data.tratamiento) });
    rows.push({ key: 'Acción', val: '<span class="demo-chip">' + esc(data.accion) + '</span>' });

    out.innerHTML = rows
      .map(
        r =>
          '<div class="demo-field-row"><span class="demo-field-key">' +
          r.key +
          '</span><div class="demo-field-val">' +
          r.val +
          '</div></div>'
      )
      .join('');
  }

  // --- Interactive Tutorial ---
  function renderTutorialStep() {
    const step = TUTORIAL_STEPS[state.activeStep] || TUTORIAL_STEPS[0];
    const panel = document.getElementById('tutorial-panel');
    if (!panel) return;
    panel.innerHTML = `
      <h3>${esc(step.title)}</h3>
      <p>${esc(step.desc)}</p>
      <ul class="step-checklist">
        ${step.items.map(item => `<li><span class="step-check">✓</span><span>${esc(item)}</span></li>`).join('')}
      </ul>
      <div class="step-tip"><strong>Consejo:</strong> ${esc(step.tip)}</div>
    `;
  }

  // --- Pack Repository ---
  async function loadCatalog() {
    try {
      if (window.location.protocol !== 'file:') {
        const res = await fetch('packs/catalog.json', { cache: 'no-cache' });
        if (res.ok) {
          const json = await res.json();
          if (Array.isArray(json.packs)) {
            state.catalog = json.packs;
            return;
          }
        }
      }
    } catch (_) {
      // Fallback to embedded snapshot below
    }
    state.catalog = EMBEDDED_CATALOG.packs || [];
  }

  async function loadPackData(packMeta) {
    if (state.packCache.has(packMeta.id)) {
      return state.packCache.get(packMeta.id);
    }
    try {
      if (window.location.protocol !== 'file:') {
        const res = await fetch(packMeta.file, { cache: 'no-cache' });
        if (res.ok) {
          const data = await res.json();
          state.packCache.set(packMeta.id, data);
          return data;
        }
      }
    } catch (_) {}
    const fallback = EMBEDDED_PACKS[packMeta.id] || null;
    if (fallback) state.packCache.set(packMeta.id, fallback);
    return fallback;
  }

  function renderFilters() {
    const wrap = document.getElementById('repo-filters');
    if (!wrap) return;
    const specialties = ['Todos', ...new Set(state.catalog.map(p => p.specialty))];
    wrap.innerHTML = specialties
      .map(
        sp =>
          `<button class="filter-pill ${state.specialty === sp ? 'is-active' : ''}" type="button" data-specialty="${esc(sp)}">${esc(sp)}</button>`
      )
      .join('');
  }

  function renderPacksGrid() {
    const grid = document.getElementById('packs-grid');
    if (!grid) return;
    const q = norm(state.search);

    const filtered = state.catalog.filter(p => {
      if (state.specialty !== 'Todos' && p.specialty !== state.specialty) return false;
      if (!q) return true;
      const haystack = norm(
        [p.name, p.specialty, p.description, ...(p.tags || []), ...(p.templateNames || [])].join(' ')
      );
      return haystack.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML =
        '<div class="empty-state">No encontramos packs con ese criterio. Prueba otro término o crea tu propio pack desde FichaAgil.</div>';
      return;
    }

    grid.innerHTML = filtered
      .map(
        p => `
        <article class="pack-card">
          <div class="pack-card-top">
            <span class="pack-specialty">${esc(p.specialty)}</span>
            <span class="pack-count">${p.templateCount} plantillas${p.snippetCount ? ' · ' + p.snippetCount + ' textos' : ''}</span>
          </div>
          <h3>${esc(p.name)}</h3>
          <p class="pack-desc">${esc(p.description)}</p>
          <div class="pack-templates-list">
            ${(p.templateNames || []).map(name => `<span class="tpl-tag">${esc(name)}</span>`).join('')}
          </div>
          <div class="pack-card-actions">
            <button class="btn" type="button" data-preview-pack="${esc(p.id)}">Vista previa</button>
            <button class="btn btn-primary" type="button" data-download-pack="${esc(p.id)}">Descargar Pack (.json)</button>
          </div>
        </article>`
      )
      .join('');
  }

  async function downloadPackById(packId) {
    const meta = state.catalog.find(p => p.id === packId);
    if (!meta) return;
    const data = await loadPackData(meta);
    if (!data) {
      showToast('No se pudo cargar el archivo del pack.');
      return;
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fichaagil-pack-${meta.id}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(`Pack "${meta.name}" descargado. Impórtalo en FichaAgil → Plantillas → Importar Pack.`);
  }

  function describeRule(label, rule) {
    if (!rule || rule.mode === 'none') return '';
    if (rule.mode === 'inherit_patient') return `<li><b>${label}:</b> Hereda última atención del usuario</li>`;
    if (rule.mode === 'fixed' && rule.fixedValue) {
      const preview = rule.fixedValue.length > 120 ? rule.fixedValue.slice(0, 120) + '…' : rule.fixedValue;
      return `<li><b>${label}:</b> ${esc(preview)}</li>`;
    }
    return '';
  }

  async function openPackModal(packId) {
    const meta = state.catalog.find(p => p.id === packId);
    if (!meta) return;
    const data = await loadPackData(meta);
    if (!data) return;

    state.modalPackId = packId;
    document.getElementById('modal-specialty').textContent = meta.specialty;
    document.getElementById('modal-title').textContent = meta.name;
    document.getElementById('modal-subtitle').textContent = `Por ${meta.author} · v${meta.version} · ${data.templates.length} plantillas${data.snippets?.length ? ' · ' + data.snippets.length + ' textos rápidos' : ''}`;

    const body = document.getElementById('modal-body');
    const blocks = [];

    if (data.config?.excludedRepeatFonasa?.length) {
      blocks.push(`
        <div class="step-tip">
          <strong>Configuración del pack:</strong> excluye automáticamente los códigos FONASA <code>${esc(data.config.excludedRepeatFonasa.join(', '))}</code> al replicar prestaciones en sesiones sucesivas.
        </div>
      `);
    }

    for (const tpl of data.templates || []) {
      const r = tpl.rules || {};
      const acts = Array.isArray(r.actividades) && r.actividades.length
        ? r.actividades
        : r.actividad?.enabled
          ? [r.actividad]
          : [];
      const rulesHtml = [
        describeRule('Anamnesis', r.anamnesis),
        describeRule('Examen físico', r.examenFisico),
        describeRule('Hipótesis', r.hipotesis),
        r.diagnosticos?.mode === 'inherit_patient'
          ? '<li><b>CIE-10:</b> Hereda del usuario</li>'
          : r.diagnosticos?.mode === 'fixed' && r.diagnosticos.fixedList?.length
            ? `<li><b>CIE-10:</b> ${esc(r.diagnosticos.fixedList.map(d => d.codigo).join(', '))}</li>`
            : '',
        acts.length
          ? `<li><b>Actividades (${acts.length}):</b> ${esc(acts.map(a => [a.tipoText, a.subactividadText || a.actividadText].filter(Boolean).join(' › ')).join('  +  '))}</li>`
          : '<li><b>Actividades:</b> Calibrar con "+ Leer de la ficha" según tu perfil</li>',
        describeRule('Observaciones', r.observaciones),
        r.procedimientos?.mode === 'inherit_patient'
          ? '<li><b>FONASA:</b> Hereda prestaciones del usuario</li>'
          : r.procedimientos?.mode === 'fixed' && r.procedimientos.fixedList?.length
            ? `<li><b>FONASA:</b> ${esc(r.procedimientos.fixedList.map(p => p.codigo).join(', '))}</li>`
            : '',
        describeRule('Ex. complementarios', r.examenesCompl),
        describeRule('Tratamiento', r.tratamiento),
        r.accionATomar?.enabled && r.accionATomar.accionText
          ? `<li><b>Acción a tomar:</b> ${esc(r.accionATomar.accionText)}</li>`
          : ''
      ]
        .filter(Boolean)
        .join('');

      blocks.push(`
        <div class="modal-tpl-card">
          <div class="modal-tpl-head">
            <strong>${esc(tpl.name)}</strong>
            <span class="modal-tpl-meta">${tpl.updatesPatientMemory ? 'Actualiza memoria local' : 'Atención puntual'}</span>
          </div>
          <ul class="modal-rule-list">${rulesHtml}</ul>
        </div>
      `);
    }

    if (data.snippets?.length) {
      blocks.push(`
        <div class="modal-tpl-card">
          <div class="modal-tpl-head">
            <strong>Textos rápidos incluidos (${data.snippets.length})</strong>
            <span class="modal-tpl-meta">Pestaña Textos</span>
          </div>
          <ul class="modal-rule-list">
            ${data.snippets.map(s => `<li><b>${esc(s.title)}:</b> ${esc(s.text)}</li>`).join('')}
          </ul>
        </div>
      `);
    }

    body.innerHTML = blocks.join('');
    document.getElementById('pack-modal').classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closePackModal() {
    document.getElementById('pack-modal').classList.remove('is-open');
    document.body.style.overflow = '';
    state.modalPackId = null;
  }

  // --- Wire Events ---
  async function init() {
    renderHeroDemo();
    renderTutorialStep();
    await loadCatalog();
    renderFilters();
    renderPacksGrid();

    document.getElementById('hero-demo-tabs')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-demo]');
      if (!btn) return;
      state.activeDemo = btn.dataset.demo;
      document.querySelectorAll('#hero-demo-tabs [data-demo]').forEach(el => {
        const active = el === btn;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-selected', String(active));
      });
      renderHeroDemo();
    });

    document.getElementById('tutorial-steps')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-step]');
      if (!btn) return;
      state.activeStep = Number(btn.dataset.step) || 0;
      document.querySelectorAll('#tutorial-steps [data-step]').forEach(el => {
        const active = el === btn;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-selected', String(active));
      });
      renderTutorialStep();
    });

    document.getElementById('repo-filters')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-specialty]');
      if (!btn) return;
      state.specialty = btn.dataset.specialty;
      renderFilters();
      renderPacksGrid();
    });

    document.getElementById('repo-search')?.addEventListener('input', e => {
      state.search = e.target.value || '';
      renderPacksGrid();
    });

    document.getElementById('packs-grid')?.addEventListener('click', e => {
      const prevBtn = e.target.closest('[data-preview-pack]');
      if (prevBtn) {
        openPackModal(prevBtn.dataset.previewPack);
        return;
      }
      const dlBtn = e.target.closest('[data-download-pack]');
      if (dlBtn) {
        downloadPackById(dlBtn.dataset.downloadPack);
      }
    });

    document.getElementById('modal-close-btn')?.addEventListener('click', closePackModal);
    document.getElementById('pack-modal')?.addEventListener('click', e => {
      if (e.target.id === 'pack-modal') closePackModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && state.modalPackId) closePackModal();
    });
    document.getElementById('modal-download-btn')?.addEventListener('click', () => {
      if (state.modalPackId) downloadPackById(state.modalPackId);
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
