import type { ProvinceId, SectorId } from './sectorModels';
import type { LanguageCode } from './translations';

export interface RegionalTerritoryShape {
  id: ProvinceId;
  kind: 'prefecture' | 'province';
  targetSectorId: SectorId;
  accentTone: 'blue' | 'green' | 'orange';
  cx: number;
  cy: number;
  svgPath: string;
}

export interface RegionalTerritoryText {
  name: string;
  uppercaseName: string;
  kindLabel: string;
  superficie: string;
  population: string;
  climat: string;
  organisation: string;
  vocations: string;
}

export interface RegionalMapCopy {
  sectionKicker: string;
  sectionTitle: string;
  sectionSubtitle: string;
  interactionHint: string;
  legendPrefecture: string;
  legendProvince: string;
  legendDominantPrefix: string;
  sectorNames: Record<SectorId, string>;
  fields: {
    superficie: string;
    population: string;
    climat: string;
    organisation: string;
    vocations: string;
  };
  moreInfoLinkLabel: string;
  closeLabel: string;
  mapAriaLabel: string;
  territories: Record<ProvinceId, RegionalTerritoryText>;
}

export const REGIONAL_MAP_VIEWBOX = {
  width: 766,
  height: 590,
};

export const REGIONAL_TERRITORY_SHAPES: RegionalTerritoryShape[] = [
  {
    id: 'benslimane',
    kind: 'province',
    targetSectorId: 'primaire',
    accentTone: 'green',
    cx: 646,
    cy: 140,
    svgPath:
      'M 640 7 L 643 8 L 648 21 L 659 19 L 660 26 L 667 33 L 672 54 L 671 65 L 680 81 L 677 90 L 681 94 L 682 101 L 692 100 L 698 105 L 709 105 L 712 109 L 719 107 L 726 112 L 728 119 L 753 118 L 753 128 L 746 132 L 745 137 L 743 139 L 738 137 L 733 145 L 728 146 L 729 152 L 746 168 L 744 173 L 736 172 L 738 189 L 731 198 L 734 231 L 730 237 L 725 235 L 712 237 L 707 227 L 699 221 L 695 231 L 669 231 L 654 244 L 640 251 L 612 251 L 609 246 L 601 245 L 597 241 L 609 222 L 606 216 L 582 205 L 578 200 L 578 190 L 583 187 L 582 179 L 585 171 L 580 168 L 581 172 L 575 174 L 572 171 L 567 173 L 557 169 L 551 160 L 549 149 L 545 146 L 546 137 L 556 130 L 567 131 L 568 126 L 572 124 L 571 108 L 585 90 L 584 86 L 589 83 L 592 74 L 573 56 L 571 46 L 605 19 L 620 17 Z',
  },
  {
    id: 'mohammedia',
    kind: 'prefecture',
    targetSectorId: 'secondaire',
    accentTone: 'orange',
    cx: 559,
    cy: 85,
    svgPath:
      'M 569 48 L 573 56 L 592 74 L 588 76 L 589 82 L 571 108 L 572 124 L 568 126 L 567 131 L 561 131 L 556 118 L 547 111 L 535 108 L 531 101 L 527 101 L 527 96 L 534 83 L 543 76 L 536 65 L 537 62 L 550 51 L 563 53 Z',
  },
  {
    id: 'casablanca',
    kind: 'prefecture',
    targetSectorId: 'tertiaire',
    accentTone: 'blue',
    cx: 491,
    cy: 102,
    svgPath:
      'M 535 64 L 543 76 L 534 83 L 525 101 L 526 104 L 502 119 L 485 121 L 483 130 L 465 131 L 443 108 L 468 89 L 491 91 L 511 85 Z',
  },
  {
    id: 'mediouna',
    kind: 'province',
    targetSectorId: 'secondaire',
    accentTone: 'orange',
    cx: 522,
    cy: 133,
    svgPath:
      'M 529 102 L 535 108 L 553 115 L 559 128 L 543 138 L 545 142 L 543 149 L 535 149 L 520 161 L 514 159 L 512 163 L 506 164 L 487 147 L 488 140 L 505 132 L 506 128 L 498 121 L 499 119 L 510 115 Z',
  },
  {
    id: 'nouaceur',
    kind: 'province',
    targetSectorId: 'secondaire',
    accentTone: 'orange',
    cx: 462,
    cy: 155,
    svgPath:
      'M 444 110 L 448 111 L 465 131 L 482 131 L 483 123 L 489 119 L 497 119 L 506 128 L 504 133 L 489 139 L 487 144 L 487 147 L 508 166 L 504 182 L 493 189 L 494 200 L 491 213 L 484 207 L 474 207 L 464 197 L 459 195 L 452 197 L 451 191 L 441 182 L 445 166 L 457 162 L 454 153 L 449 153 L 447 148 L 440 143 L 433 143 L 431 139 L 422 141 L 418 136 L 399 138 L 392 130 L 395 125 L 414 115 L 423 117 Z',
  },
  {
    id: 'berrechid',
    kind: 'province',
    targetSectorId: 'secondaire',
    accentTone: 'orange',
    cx: 450,
    cy: 226,
    svgPath:
      'M 389 129 L 392 129 L 399 138 L 418 136 L 422 141 L 440 143 L 449 150 L 449 153 L 454 153 L 456 161 L 445 166 L 441 182 L 450 190 L 452 197 L 455 195 L 464 197 L 474 207 L 487 209 L 489 213 L 493 211 L 495 199 L 493 189 L 504 182 L 508 164 L 520 161 L 535 149 L 547 148 L 557 169 L 575 174 L 580 173 L 581 170 L 585 172 L 582 179 L 583 187 L 578 190 L 576 202 L 593 209 L 600 215 L 605 215 L 608 220 L 607 226 L 597 240 L 586 238 L 575 244 L 573 264 L 578 267 L 577 269 L 551 275 L 549 279 L 542 276 L 537 279 L 532 277 L 535 284 L 530 286 L 531 289 L 523 298 L 516 295 L 515 285 L 512 282 L 505 282 L 503 273 L 494 272 L 495 255 L 481 262 L 468 261 L 460 257 L 446 259 L 439 256 L 443 261 L 440 265 L 441 272 L 452 279 L 443 283 L 446 290 L 439 292 L 435 297 L 434 313 L 424 313 L 411 301 L 406 303 L 403 300 L 394 311 L 383 309 L 379 317 L 369 311 L 334 308 L 333 284 L 325 289 L 329 279 L 321 274 L 321 264 L 314 265 L 312 262 L 319 256 L 324 246 L 324 237 L 329 235 L 341 239 L 349 237 L 353 233 L 353 228 L 348 225 L 352 216 L 362 221 L 369 213 L 367 202 L 371 195 L 366 190 L 367 169 L 361 155 L 351 145 L 367 135 L 376 135 Z',
  },
  {
    id: 'el_jadida',
    kind: 'province',
    targetSectorId: 'secondaire',
    accentTone: 'orange',
    cx: 226,
    cy: 298,
    svgPath:
      'M 346 145 L 351 145 L 364 161 L 367 170 L 366 190 L 370 194 L 367 202 L 369 213 L 362 221 L 358 221 L 351 215 L 348 225 L 353 228 L 353 231 L 347 237 L 339 238 L 334 235 L 324 237 L 324 246 L 319 256 L 316 257 L 313 253 L 308 261 L 312 262 L 310 265 L 312 269 L 317 263 L 321 264 L 320 276 L 326 282 L 325 289 L 329 288 L 332 291 L 330 294 L 334 295 L 335 311 L 332 313 L 334 326 L 328 326 L 327 329 L 335 334 L 335 341 L 328 341 L 328 343 L 339 349 L 333 353 L 335 357 L 333 364 L 337 364 L 339 368 L 332 377 L 337 379 L 345 371 L 352 376 L 347 379 L 347 382 L 352 384 L 348 391 L 333 400 L 316 401 L 311 392 L 302 387 L 295 390 L 278 388 L 277 373 L 273 369 L 265 366 L 256 369 L 253 362 L 242 357 L 237 362 L 225 364 L 225 371 L 218 372 L 208 389 L 200 393 L 184 393 L 180 398 L 172 395 L 170 400 L 156 411 L 137 416 L 124 409 L 119 414 L 118 422 L 109 427 L 100 414 L 91 409 L 72 425 L 68 423 L 64 426 L 55 409 L 53 395 L 42 385 L 65 367 L 106 323 L 111 323 L 115 319 L 117 310 L 151 271 L 157 259 L 153 248 L 170 229 L 175 229 L 179 221 L 190 213 L 194 213 L 198 219 L 209 219 L 221 213 L 245 195 L 260 175 L 289 169 L 297 163 L 310 161 Z',
  },
  {
    id: 'settat',
    kind: 'province',
    targetSectorId: 'primaire',
    accentTone: 'green',
    cx: 541,
    cy: 390,
    svgPath:
      'M 700 222 L 712 237 L 717 239 L 724 236 L 725 239 L 718 245 L 717 258 L 711 272 L 711 284 L 704 286 L 706 296 L 698 304 L 703 311 L 695 319 L 692 334 L 688 337 L 676 336 L 673 339 L 676 347 L 669 391 L 665 405 L 659 413 L 662 421 L 657 434 L 662 449 L 673 459 L 673 475 L 669 484 L 673 494 L 669 496 L 671 504 L 668 506 L 668 512 L 651 543 L 649 564 L 640 567 L 629 581 L 611 579 L 603 567 L 590 563 L 589 558 L 581 551 L 572 553 L 569 547 L 564 549 L 563 543 L 552 527 L 540 530 L 536 534 L 529 529 L 521 528 L 521 533 L 518 535 L 517 527 L 512 523 L 503 533 L 499 531 L 496 533 L 491 525 L 487 525 L 486 530 L 483 531 L 477 521 L 469 525 L 441 488 L 441 475 L 435 472 L 431 459 L 424 460 L 422 457 L 412 456 L 409 447 L 393 445 L 386 437 L 382 437 L 373 419 L 365 412 L 363 401 L 350 388 L 355 383 L 352 377 L 354 374 L 350 373 L 349 369 L 342 374 L 337 371 L 339 364 L 336 364 L 333 353 L 338 353 L 339 347 L 330 344 L 335 341 L 335 334 L 330 331 L 335 327 L 333 320 L 338 314 L 334 309 L 369 311 L 379 317 L 383 309 L 396 311 L 403 300 L 406 303 L 411 301 L 424 313 L 436 313 L 433 308 L 435 297 L 439 292 L 447 291 L 443 283 L 453 278 L 451 275 L 446 276 L 440 270 L 444 258 L 460 257 L 480 263 L 493 256 L 494 272 L 503 273 L 505 282 L 512 282 L 516 295 L 523 298 L 532 286 L 536 286 L 535 279 L 538 277 L 549 279 L 551 275 L 562 275 L 577 269 L 578 267 L 573 264 L 573 251 L 575 244 L 582 239 L 597 240 L 601 245 L 609 246 L 612 251 L 642 251 L 646 246 L 659 241 L 669 231 L 692 233 Z',
  },
  {
    id: 'sidi_bennour',
    kind: 'province',
    targetSectorId: 'primaire',
    accentTone: 'green',
    cx: 193,
    cy: 460,
    svgPath:
      'M 242 358 L 253 362 L 256 369 L 262 366 L 273 369 L 277 374 L 278 388 L 285 388 L 286 391 L 307 389 L 313 395 L 315 402 L 319 399 L 333 400 L 331 409 L 334 421 L 331 429 L 324 436 L 324 444 L 321 448 L 321 451 L 331 459 L 333 468 L 328 476 L 329 483 L 319 490 L 310 505 L 303 507 L 282 523 L 265 525 L 264 530 L 253 541 L 239 541 L 231 557 L 214 559 L 207 565 L 196 565 L 191 571 L 182 569 L 170 581 L 171 565 L 161 558 L 162 550 L 151 542 L 153 522 L 135 497 L 116 495 L 112 499 L 108 499 L 107 496 L 103 499 L 99 497 L 80 499 L 77 495 L 73 495 L 68 499 L 64 497 L 57 499 L 45 483 L 27 468 L 27 459 L 23 456 L 23 452 L 35 435 L 19 422 L 13 410 L 39 387 L 46 387 L 52 394 L 63 427 L 72 425 L 91 409 L 97 411 L 107 425 L 112 427 L 118 422 L 119 414 L 124 409 L 141 419 L 140 416 L 145 413 L 163 407 L 172 395 L 180 398 L 191 392 L 201 393 L 211 386 L 219 371 L 225 371 L 229 363 L 237 362 Z',
  },
];

export const REGIONAL_MAP_DATA: Record<LanguageCode, RegionalMapCopy> = {
  fr: {
    sectionKicker: 'Carte territoriale · 2 préfectures & 7 provinces (19 448 km²)',
    sectionTitle: 'Carte interactive de la région Casablanca-Settat',
    sectionSubtitle:
      'Cliquez sur une préfecture ou une province pour afficher sa fiche territoriale et accéder directement à l’analyse sectorielle correspondante.',
    interactionHint: 'Cliquez sur un territoire pour afficher sa fiche',
    legendPrefecture: '2 préfectures',
    legendProvince: '7 provinces',
    legendDominantPrefix: 'Secteur clé :',
    sectorNames: {
      primaire: 'Secteur Primaire',
      secondaire: 'Secteur Secondaire',
      tertiaire: 'Secteur Tertiaire',
    },
    fields: {
      superficie: 'Superficie',
      population: 'Population',
      climat: 'Climat',
      organisation: 'Organisation administrative',
      vocations: 'Vocations économiques',
    },
    moreInfoLinkLabel: "Pour plus d'informations, cliquez ici",
    closeLabel: 'Fermer la fiche',
    mapAriaLabel: 'Carte interactive des 2 préfectures et 7 provinces de Casablanca-Settat',
    territories: {
      casablanca: {
        name: 'Casablanca',
        uppercaseName: 'CASABLANCA',
        kindLabel: 'Préfecture',
        superficie: '217 km²',
        population: '3 359 818 habitants',
        climat: 'Océanique tempéré',
        organisation: '16 arrondissements (commune urbaine) et commune du Méchouar',
        vocations:
          'Finance et assurances (CFC), offshoring/tech (CasaNearshore, Technopark), logistique portuaire et sièges sociaux (86 % des entreprises)',
      },
      mohammedia: {
        name: 'Mohammedia',
        uppercaseName: 'MOHAMMEDIA',
        kindLabel: 'Préfecture',
        superficie: '277 km²',
        population: '404 648 habitants',
        climat: 'Océanique',
        organisation: '2 communes urbaines et 4 communes rurales',
        vocations:
          'Industrie chimique et raffinage, port énergétique, pêche maritime côtière, logistique et enseignement supérieur',
      },
      mediouna: {
        name: 'Médiouna',
        uppercaseName: 'MÉDIOUNA',
        kindLabel: 'Province',
        superficie: '216 km²',
        population: '172 680 habitants',
        climat: 'Océanique subhumide',
        organisation: '2 communes urbaines et 3 communes rurales',
        vocations:
          'Zones industrielles et logistiques, matériaux de construction, BTP et ceinture maraîchère périurbaine',
      },
      nouaceur: {
        name: 'Nouaceur',
        uppercaseName: 'NOUACEUR',
        kindLabel: 'Province',
        superficie: '446 km²',
        population: '333 604 habitants',
        climat: 'Océanique',
        organisation: '3 communes urbaines et 2 communes rurales',
        vocations:
          'Aéronautique (Midparc), câblage automobile, services aéroportuaires (Mohammed V) et plateformes logistiques',
      },
      berrechid: {
        name: 'Berrechid',
        uppercaseName: 'BERRECHID',
        kindLabel: 'Province',
        superficie: '2 530 km²',
        population: '484 518 habitants',
        climat: 'Semi-aride à influence océanique',
        organisation: '6 communes urbaines et 16 communes rurales',
        vocations:
          'Industrie automobile et créations d’entreprises, maraîchage intensif, élevage laitier et aviculture',
      },
      benslimane: {
        name: 'Benslimane',
        uppercaseName: 'BENSLIMANE',
        kindLabel: 'Province',
        superficie: '2 760 km²',
        population: '233 123 habitants',
        climat: 'Continental',
        organisation: '3 communes urbaines et 12 communes rurales',
        vocations:
          'Tourisme (balnéaire, écologique et médical), agriculture (56 % de la superficie de la province), industrie non polluante',
      },
      settat: {
        name: 'Settat',
        uppercaseName: 'SETTAT',
        kindLabel: 'Province',
        superficie: '7 220 km² (35 % de la région)',
        population: '634 184 habitants',
        climat: 'Continental semi-aride',
        organisation: '5 communes urbaines et 41 communes rurales',
        vocations:
          'Industrie, agriculture céréalière et ovine, tourisme écologique et culturel',
      },
      el_jadida: {
        name: 'El Jadida',
        uppercaseName: 'EL JADIDA',
        kindLabel: 'Province',
        superficie: '3 870 km²',
        population: '786 716 habitants',
        climat: 'Océanique',
        organisation: '4 communes urbaines et 23 communes rurales',
        vocations:
          'Industrie lourde et phosphates (Jorf Lasfar), pêche maritime, agriculture irriguée et tourisme balnéaire',
      },
      sidi_bennour: {
        name: 'Sidi Bennour',
        uppercaseName: 'SIDI BENNOUR',
        kindLabel: 'Province',
        superficie: '3 007 km²',
        population: '452 448 habitants',
        climat: 'Océanique',
        organisation: '2 communes urbaines et 23 communes rurales',
        vocations:
          'Agriculture, élevage (plus grand marché aux bestiaux, 6 ha), industrie sucrière, tourisme balnéaire et culturel',
      },
    },
  },

  en: {
    sectionKicker: 'Territorial Map · 2 Prefectures & 7 Provinces (19,448 km²)',
    sectionTitle: 'Interactive Map of the Casablanca-Settat Region',
    sectionSubtitle:
      'Click or tap any prefecture or province to open its geographic profile and jump directly to its core economic sector analysis.',
    interactionHint: 'Click or tap a territory to open its card',
    legendPrefecture: '2 prefectures',
    legendProvince: '7 provinces',
    legendDominantPrefix: 'Lead sector:',
    sectorNames: {
      primaire: 'Primary Sector',
      secondaire: 'Secondary Sector',
      tertiaire: 'Tertiary Sector',
    },
    fields: {
      superficie: 'Area',
      population: 'Population',
      climat: 'Climate',
      organisation: 'Administrative divisions',
      vocations: 'Economic profile',
    },
    moreInfoLinkLabel: 'Click here for more information',
    closeLabel: 'Close card',
    mapAriaLabel: 'Interactive map of Casablanca-Settat prefectures and provinces',
    territories: {
      casablanca: {
        name: 'Casablanca',
        uppercaseName: 'CASABLANCA',
        kindLabel: 'Prefecture',
        superficie: '217 km²',
        population: '3,359,818 inhabitants',
        climat: 'Temperate oceanic',
        organisation: '16 urban districts (municipality) and Méchouar',
        vocations:
          'Finance & insurance (CFC), offshoring/tech (CasaNearshore, Technopark), port logistics & corporate HQs (86% of active firms)',
      },
      mohammedia: {
        name: 'Mohammedia',
        uppercaseName: 'MOHAMMEDIA',
        kindLabel: 'Prefecture',
        superficie: '277 km²',
        population: '404,648 inhabitants',
        climat: 'Oceanic',
        organisation: '2 urban communes and 4 rural communes',
        vocations:
          'Chemicals & refining, energy port, coastal maritime fishing, logistics, and university/research spillovers',
      },
      mediouna: {
        name: 'Médiouna',
        uppercaseName: 'MÉDIOUNA',
        kindLabel: 'Province',
        superficie: '216 km²',
        population: '172,680 inhabitants',
        climat: 'Sub-humid oceanic',
        organisation: '2 urban communes and 3 rural communes',
        vocations:
          'Industrial & logistics zones, building materials, construction (BTP), and peri-urban market gardening',
      },
      nouaceur: {
        name: 'Nouaceur',
        uppercaseName: 'NOUACEUR',
        kindLabel: 'Province',
        superficie: '446 km²',
        population: '333,604 inhabitants',
        climat: 'Oceanic',
        organisation: '3 urban communes and 2 rural communes',
        vocations:
          'Aerospace (Midparc), automotive components, Mohammed V airport services, and freight logistics hubs',
      },
      berrechid: {
        name: 'Berrechid',
        uppercaseName: 'BERRECHID',
        kindLabel: 'Province',
        superficie: '2,530 km²',
        population: '484,518 inhabitants',
        climat: 'Semi-arid with oceanic influence',
        organisation: '6 urban communes and 16 rural communes',
        vocations:
          'Automotive wiring & new firms, market gardening, dairy farming, and poultry production',
      },
      benslimane: {
        name: 'Benslimane',
        uppercaseName: 'BENSLIMANE',
        kindLabel: 'Province',
        superficie: '2,760 km²',
        population: '233,123 inhabitants',
        climat: 'Continental',
        organisation: '3 urban communes and 12 rural communes',
        vocations:
          'Tourism (coastal, eco & medical), agriculture (56% of province area), non-polluting industry',
      },
      settat: {
        name: 'Settat',
        uppercaseName: 'SETTAT',
        kindLabel: 'Province',
        superficie: '7,220 km² (35% of the region)',
        population: '634,184 inhabitants',
        climat: 'Semi-arid continental',
        organisation: '5 urban communes and 41 rural communes',
        vocations:
          'Industry, cereal & livestock agriculture, eco-tourism and cultural tourism',
      },
      el_jadida: {
        name: 'El Jadida',
        uppercaseName: 'EL JADIDA',
        kindLabel: 'Province',
        superficie: '3,870 km²',
        population: '786,716 inhabitants',
        climat: 'Oceanic',
        organisation: '4 urban communes and 23 rural communes',
        vocations:
          'Heavy industry & phosphates (Jorf Lasfar), maritime fishing, irrigated farming, and coastal tourism',
      },
      sidi_bennour: {
        name: 'Sidi Bennour',
        uppercaseName: 'SIDI BENNOUR',
        kindLabel: 'Province',
        superficie: '3,007 km²',
        population: '452,448 inhabitants',
        climat: 'Oceanic',
        organisation: '2 urban communes and 23 rural communes',
        vocations:
          'Agriculture, livestock (6-ha market), sugar agro-industry, coastal and cultural tourism',
      },
    },
  },

  ar: {
    sectionKicker: 'الخريطة الترابية · عمالتان و7 أقاليم (19.448 كلم²)',
    sectionTitle: 'الخريطة التفاعلية لجهة الدار البيضاء-سطات',
    sectionSubtitle:
      'انقر على أي عمالة أو إقليم لعرض بطاقته الترابية والانتقال مباشرة إلى تحليل قطاعه الرئيسي.',
    interactionHint: 'انقر على أي إقليم لعرض بطاقته',
    legendPrefecture: 'عمالتان',
    legendProvince: '7 أقاليم',
    legendDominantPrefix: 'القطاع المحرك:',
    sectorNames: {
      primaire: 'القطاع الأولي',
      secondaire: 'القطاع الثانوي',
      tertiaire: 'القطاع الثالثي',
    },
    fields: {
      superficie: 'المساحة',
      population: 'السكان',
      climat: 'المناخ',
      organisation: 'التنظيم الإداري',
      vocations: 'المؤهلات الاقتصادية',
    },
    moreInfoLinkLabel: 'للمزيد من المعلومات، انقر هنا',
    closeLabel: 'إغلاق البطاقة',
    mapAriaLabel: 'خريطة تفاعلية لعمالات وأقاليم جهة الدار البيضاء-سطات',
    territories: {
      casablanca: {
        name: 'الدار البيضاء',
        uppercaseName: 'الدار البيضاء',
        kindLabel: 'عمالة',
        superficie: '217 كلم²',
        population: '3.359.818 نسمة',
        climat: 'محيطي معتدل',
        organisation: '16 مقاطعة حضرية وبلدية المشور',
        vocations:
          'المالية والتأمين (CFC)، ترحيل الخدمات والتكنولوجيا (كازانيرشور، تكنوبارك)، الميناء ومقرات 86% من الشركات',
      },
      mohammedia: {
        name: 'المحمدية',
        uppercaseName: 'المحمدية',
        kindLabel: 'عمالة',
        superficie: '277 كلم²',
        population: '404.648 نسمة',
        climat: 'محيطي',
        organisation: 'جماعتان حضريتان و4 جماعات قروية',
        vocations:
          'الصناعة الكيماوية والتكرير، الميناء الطاقي، الصيد البحري الساحلي، اللوجستيك والجامعة',
      },
      mediouna: {
        name: 'مديونة',
        uppercaseName: 'مديونة',
        kindLabel: 'إقليم',
        superficie: '216 كلم²',
        population: '172.680 نسمة',
        climat: 'محيطي شبه رطب',
        organisation: 'جماعتان حضريتان و3 جماعات قروية',
        vocations:
          'المناطق الصناعية واللوجستية، مواد البناء، البناء والأشغال العمومية والفلاحة القريبة',
      },
      nouaceur: {
        name: 'النواصر',
        uppercaseName: 'النواصر',
        kindLabel: 'إقليم',
        superficie: '446 كلم²',
        population: '333.604 نسمة',
        climat: 'محيطي',
        organisation: '3 جماعات حضرية وجماعتان قرويتان',
        vocations:
          'صناعة الطيران (ميدبارك)، مكونات السيارات، خدمات مطار محمد الخامس واللوجستيك',
      },
      berrechid: {
        name: 'برشيد',
        uppercaseName: 'برشيد',
        kindLabel: 'إقليم',
        superficie: '2.530 كلم²',
        population: '484.518 نسمة',
        climat: 'شبه جاف بتأثير محيطي',
        organisation: '6 جماعات حضرية و16 جماعة قروية',
        vocations:
          'صناعة كابلات السيارات وإحداث المقاولات، الخضروات، الحليب وتربية الدواجن',
      },
      benslimane: {
        name: 'بنسليمان',
        uppercaseName: 'بنسليمان',
        kindLabel: 'إقليم',
        superficie: '2.760 كلم²',
        population: '233.123 نسمة',
        climat: 'قاري',
        organisation: '3 جماعات حضرية و12 جماعة قروية',
        vocations:
          'السياحة (الشاطئية، البيئية والطبية)، الفلاحة (56% من مساحة الإقليم)، والصناعة غير الملوثة',
      },
      settat: {
        name: 'سطات',
        uppercaseName: 'سطات',
        kindLabel: 'إقليم',
        superficie: '7.220 كلم² (35% من الجهة)',
        population: '634.184 نسمة',
        climat: 'قاري شبه جاف',
        organisation: '5 جماعات حضرية و41 جماعة قروية',
        vocations:
          'الصناعة، زراعة الحبوب وتربية المواشي، والسياحة البيئية والثقافية',
      },
      el_jadida: {
        name: 'الجديدة',
        uppercaseName: 'الجديدة',
        kindLabel: 'إقليم',
        superficie: '3.870 كلم²',
        population: '786.716 نسمة',
        climat: 'محيطي',
        organisation: '4 جماعات حضرية و23 جماعة قروية',
        vocations:
          'الصناعة الثقيلة والفوسفاط (الجرف الأصفر)، الصيد البحري، الفلاحة المسقية والسياحة الشاطئية',
      },
      sidi_bennour: {
        name: 'سيدي بنور',
        uppercaseName: 'سيدي بنور',
        kindLabel: 'إقليم',
        superficie: '3.007 كلم²',
        population: '452.448 نسمة',
        climat: 'محيطي',
        organisation: 'جماعتان حضريتان و23 جماعة قروية',
        vocations:
          'الفلاحة، تربية المواشي (أكبر سوق على 6 هكتارات)، صناعة السكر، والسياحة الشاطئية والثقافية',
      },
    },
  },
};
