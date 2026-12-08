/**
 * ==========================================================================
 * DONNÉES DU PORTFOLIO — JUNIOR NGOKANA (BTS SIO SISR)
 * ==========================================================================
 * Modifiez ce fichier pour mettre à jour facilement vos expériences,
 * compétences, projets, documents E5 et sujets de veille.
 * Tous les champs manquants sont clairement marqués [À COMPLÉTER].
 * ==========================================================================
 */

const PORTFOLIO_DATA = {
    /* ----------------------------------------------------------------------
       2. EXPÉRIENCES PROFESSIONNELLES
       ---------------------------------------------------------------------- */
    experiences: [
        {
            company: 'Prestaclic',
            role: 'Stagiaire Support Informatique et Administration Systèmes & Réseaux',
            address: '31 rue de la Grosse Pierre, 78540 Vernouillet (Yvelines, Île-de-France)',
            period: 'Du 29 juin au 31 juillet ',
            missions: [
                'Gestion des appels clients via Wazo',
                'Qualification des incidents',
                'Escalade des demandes techniques sur Slack',
                'Migration de comptes utilisateurs vers Azure Active Directory avec un outil développé en interne',
                'Assistance et dépannage à distance (NinjaOne, Atera)',
                'Découverte et configuration d\'un pare-feu OPNsense',
                'Support utilisateurs'
            ],
            competences: [
                'Gestion des incidents',
                'Azure AD',
                'Support utilisateurs',
                'Travail d\'équipe',
                'Communication professionnelle',
                'Sécurisation réseau',
                'Administration des identités'
            ],
            outils: ['Wazo', 'Slack', 'Azure AD', 'NinjaOne', 'Atera', 'OPNsense']
        },
        {
            company: 'Cabinet d\'Avocat Maître NGANGA',
            role: 'Stagiaire Support Informatique',
            address: '12 allée des Platanes Fourchu, 93390 Clichy-sous-Bois',
            period: 'Du 2 novembre au 4 décembre ',
            missions: [
                'Gestion de tickets',
                'Qualification des incidents',
                'Escalade des demandes techniques',
                'Utilisation de GLPI',
                'Suivi des demandes utilisateurs'
            ],
            competences: [
                'Gestion des incidents',
                'GLPI',
                'Méthodologie IT',
                'Communication utilisateur',
                'Rigueur professionnelle'
            ],
            outils: ['GLPI']
        }
    ],

    /* ----------------------------------------------------------------------
       3. COMPÉTENCES
       [À COMPLÉTER] Renseignez `level` (ex. 75) pour afficher votre pourcentage
       réel sur la jauge animée. Tant que `level` est null, la mention
       [À COMPLÉTER] est affichée.
       ---------------------------------------------------------------------- */
    skills: [
        {
            id: 'systemes',
            title: 'Administration Systèmes',
            icon: 'server',
            level: null,
            tags: ['Windows Server', 'Active Directory', 'Azure AD', 'PowerShell']
        },
        {
            id: 'reseaux',
            title: 'Réseaux',
            icon: 'network',
            level: null,
            tags: ['Cisco', 'VLAN', 'DHCP', 'DNS', 'NAT', 'routage']
        },
        {
            id: 'cyber',
            title: 'Cybersécurité',
            icon: 'shield',
            level: null,
            tags: ['OPNsense', 'bonnes pratiques ANSSI']
        },
        {
            id: 'support',
            title: 'Support informatique',
            icon: 'headset',
            level: null,
            tags: ['GLPI', 'gestion des incidents', 'support utilisateurs', 'assistance à distance']
        }
    ],

    /* ----------------------------------------------------------------------
       4. PROJET PRINCIPAL (SECTION PRIORITAIRE E5)
       Structure extensible : ajoutez d'autres objets dans ce tableau si vous
       souhaitez présenter d'autres projets ultérieurement.
       ---------------------------------------------------------------------- */
    projects: [
        {
            id: 'projet-principal',
            isFeatured: true,
            badge: 'Projet principal · BTS SIO SISR',
            type: 'Administration Système et Réseaux',
            title: 'Infrastructure Active Directory sécurisée avec segmentation VLAN',
            description: [
                'Conception et déploiement d\'une infrastructure Windows Server 2022 destinée à une PME. Mise en place d\'un contrôleur de domaine Active Directory intégrant les services DNS et DHCP afin de centraliser la gestion des utilisateurs, des postes de travail et des ressources réseau.',
                'L\'infrastructure est segmentée en trois VLAN distincts : Direction, Informatique et Invités. Cette architecture permet d\'améliorer la sécurité, le contrôle des accès et l\'organisation du réseau. Le projet inclut également la création d\'utilisateurs, de groupes, d\'unités d\'organisation (OU), ainsi que l\'application de stratégies de groupe (GPO).'
            ],
            problematique: 'Comment centraliser l\'administration des utilisateurs et des postes d\'une PME tout en isolant les flux sensibles grâce à une segmentation réseau sécurisée ?',
            fonctionnalites: [
                'Active Directory Domain Services',
                'DNS',
                'DHCP',
                'Gestion des utilisateurs et groupes',
                'GPO',
                'Segmentation réseau par VLAN',
                'Routage inter-VLAN',
                'Sécurisation des accès réseau'
            ],
            solutions: [
                {
                    brique: 'Contrôleur de domaine',
                    detail: 'Windows Server 2022 (DC01 — 192.168.20.10/24) : Active Directory Domain Services, utilisateurs, groupes et unités d\'organisation (OU)'
                },
                {
                    brique: 'Services réseau intégrés',
                    detail: 'DNS interne (192.168.20.10) et étendues DHCP pour les VLAN 10 (192.168.10.50-150) et VLAN 20 (192.168.20.50-150)'
                },
                {
                    brique: 'Stratégies de groupe',
                    detail: 'Déploiement et application de GPO par OU pour uniformiser et sécuriser les postes Windows 11'
                },
                {
                    brique: 'Segmentation par VLAN',
                    detail: '3 VLAN distincts : VLAN 10 Direction (192.168.10.0/24), VLAN 20 Informatique (192.168.20.0/24), VLAN 30 Invités (192.168.30.0/24)'
                },
                {
                    brique: 'Routage & Pare-feu',
                    detail: 'OPNsense (passerelles .254 sur chaque VLAN) : routage inter-VLAN, relais DHCP, NAT WAN et isolation stricte du VLAN 30 Invités'
                },
                {
                    brique: 'Environnement virtualisé',
                    detail: 'Maquette déployée sous VMware/VirtualBox avec contrôleur de domaine, pare-feu OPNsense et clients Windows 11'
                }
            ],
            technologies: [
                'Windows Server 2022',
                'Active Directory',
                'DNS',
                'DHCP',
                'GPO',
                'VLAN',
                'OPNsense',
                'Windows 11',
                'VMware/VirtualBox'
            ],
            competences: [
                'Déploiement et administration Active Directory (AD DS, OU, groupes, GPO)',
                'Configuration des services réseau DNS et DHCP avec relais inter-VLAN',
                'Segmentation réseau par VLAN (Direction, Informatique, Invités)',
                'Mise en place du routage inter-VLAN et filtrage OPNsense',
                'Sécurisation des accès réseau et isolation des segments sensibles'
            ],
            difficultes: '1) Distribution DHCP multi-VLAN : le serveur DHCP (192.168.20.10) étant placé dans le VLAN 20, les postes du VLAN 10 ne recevaient pas d\'adresse IP ; résolution via l\'activation du relais DHCP sur OPNsense vers 192.168.20.10. 2) Jonction au domaine et application des GPO depuis le VLAN 10 : échecs initiaux liés aux règles de filtrage inter-VLAN ; résolution par l\'ouverture ciblée des ports AD/DNS/LDAP/Kerberos/SMB entre VLAN 10 et 192.168.20.10 tout en maintenant le blocage complet du VLAN 30 Invités.',
            resultats: [
                'Centralisation de l\'administration des utilisateurs',
                'Attribution automatique des adresses IP',
                'Résolution de noms via DNS interne',
                'Isolation des réseaux sensibles',
                'Infrastructure sécurisée et évolutive'
            ],
            livrables: {
                schemaReseau: {
                    imageUrl: '', // Optionnel : renseignez une image exportée (ex: 'assets/images/schema-ad-vlan.png') pour remplacer le schéma vectoriel intégré
                    caption: 'Architecture réseau Active Directory & segmentation VLAN (Direction / Informatique / Invités)'
                },
                planAdressage: [
                    {
                        vlan: 'VLAN 10 — Direction',
                        subnet: '192.168.10.0/24',
                        gateway: '192.168.10.254',
                        dhcpRange: '192.168.10.50 – 192.168.10.150',
                        role: 'Postes Windows 11 Direction (accès autorisé vers AD/DNS 192.168.20.10, bloqué vers Invités)'
                    },
                    {
                        vlan: 'VLAN 20 — Informatique',
                        subnet: '192.168.20.0/24',
                        gateway: '192.168.20.254',
                        dhcpRange: '192.168.20.50 – 192.168.20.150 (DC01 fixe : .10)',
                        role: 'Contrôleur de domaine Windows Server 2022 (AD DS, DNS, DHCP) et postes IT'
                    },
                    {
                        vlan: 'VLAN 30 — Invités',
                        subnet: '192.168.30.0/24',
                        gateway: '192.168.30.254',
                        dhcpRange: '192.168.30.50 – 192.168.30.200 (DHCP OPNsense)',
                        role: 'Accès Internet uniquement via NAT — isolation totale des VLAN 10 et 20'
                    }
                ],
                equipements: [
                    { nom: 'OPNsense (Pare-feu / Routeur)', vlan: 'WAN + VLAN 10 / 20 / 30', ip: '192.168.10.254 · 192.168.20.254 · 192.168.30.254', service: 'Routage inter-VLAN, filtrage, NAT, relais DHCP' },
                    { nom: 'DC01 (Windows Server 2022)', vlan: 'VLAN 20 — Informatique', ip: '192.168.20.10/24', service: 'AD DS, DNS interne, DHCP (VLAN 10 & 20), GPO' },
                    { nom: 'Postes clients Windows 11', vlan: 'VLAN 10 & VLAN 20', ip: 'Attribution dynamique DHCP', service: 'Membres du domaine AD, réception des GPO' },
                    { nom: 'Postes / appareils Invités', vlan: 'VLAN 30 — Invités', ip: '192.168.30.50 – .200', service: 'Hors domaine, sortie Internet seule' }
                ],
                captures: [
                    // [À COMPLÉTER] Ajoutez vos captures réelles dans imageUrl
                    { imageUrl: '', caption: '[À COMPLÉTER : Capture Active Directory (OU Direction/Informatique, groupes, GPO)]' },
                    { imageUrl: '', caption: '[À COMPLÉTER : Capture services DNS et étendues DHCP Windows Server 2022]' },
                    { imageUrl: '', caption: '[À COMPLÉTER : Capture interfaces VLAN et règles pare-feu OPNsense]' }
                ],
                docPdf: '' // [À COMPLÉTER] Ex: 'assets/docs/Documentation_AD_VLAN.pdf'
            }
        }
    ],

    /* ----------------------------------------------------------------------
       5. ÉPREUVE E5 (LIÉE AU PROJET PRINCIPAL & TABLEAU DE SYNTHÈSE)
       ---------------------------------------------------------------------- */
    e5: [
        {
            badge: 'Document officiel',
            title: 'Tableau de synthèse',
            description: 'Récapitulatif des réalisations professionnelles effectuées au CFA Ingetis Paris et en stage (Prestaclic, Cabinet Maître NGANGA), mises en correspondance avec les 6 compétences du Bloc 1 BTS SIO SISR.',
            tags: ['Référentiel BTS SIO SISR', 'Bloc 1 — E5', 'Formation & Stages'],
            linkedProjectId: null,
            anchorTarget: '#e5TableauWrap',
            anchorLabel: 'Consulter le tableau ↓',
            pdfUrl: '', // Optionnel : ajoutez le chemin vers votre PDF officiel signé si disponible
            buttonLabel: 'Télécharger le Tableau (PDF)'
        },
        {
            badge: 'Situation professionnelle Réseau',
            title: 'Situation professionnelle Réseau',
            description: 'Situation liée au Projet principal portant sur la segmentation en 3 VLAN (Direction, Informatique, Invités), le routage inter-VLAN et la sécurisation des accès via OPNsense.',
            tags: ['OPNsense', 'VLAN', 'Routage inter-VLAN', 'Sécurisation des accès'],
            linkedProjectId: 'projet-principal',
            linkedTab: 'solutions',
            projectBtnLabel: 'Voir le projet',
            pdfUrl: '', // [À COMPLÉTER] Ex: 'assets/docs/E5_Situation_Reseau.pdf'
            buttonLabel: 'Télécharger la fiche Réseau (PDF)'
        },
        {
            badge: 'Situation professionnelle Système',
            title: 'Situation professionnelle Système',
            description: 'Situation liée au Projet principal portant sur le déploiement de Windows Server 2022, Active Directory (utilisateurs, groupes, OU, GPO), DNS, DHCP et postes Windows 11.',
            tags: ['Windows Server 2022', 'Active Directory', 'DNS', 'DHCP', 'GPO', 'Windows 11'],
            linkedProjectId: 'projet-principal',
            linkedTab: 'solutions',
            projectBtnLabel: 'Voir le projet',
            pdfUrl: '', // [À COMPLÉTER] Ex: 'assets/docs/E5_Situation_Systeme.pdf'
            buttonLabel: 'Télécharger la fiche Système (PDF)'
        }
    ],

    tableauSynthese: {
        diplome: 'BTS SERVICES INFORMATIQUES AUX ORGANISATIONS',
        session: 'SESSION 2026',
        nomPrenom: 'NGOKANA Junior',
        numeroCandidat: 'À compléter',
        centreFormation: 'CFA Ingetis Paris',
        option: 'SISR',
        portfolioUrl: '', // Laissez vide pour afficher automatiquement l'URL du site déployé
        competences: [
            {
                label: 'Gérer le patrimoine informatique',
                items: [
                    'Recenser et identifier les ressources numériques',
                    'Exploiter des référentiels, normes et standards adoptés par le prestataire informatique',
                    'Mettre en place et vérifier les niveaux d\'habilitation associés à un service',
                    'Vérifier les conditions de la continuité d\'un service informatique',
                    'Gérer des sauvegardes',
                    'Vérifier le respect des règles d\'utilisation des ressources numériques'
                ]
            },
            {
                label: 'Répondre aux incidents et aux demandes d\'assistance et d\'évolution',
                items: [
                    'Collecter, suivre et orienter des demandes',
                    'Traiter des demandes concernant les services réseau et système, applicatifs',
                    'Traiter des demandes concernant les applications'
                ]
            },
            {
                label: 'Développer la présence en ligne de l\'organisation',
                items: [
                    'Participer à la valorisation de l\'image de l\'organisation sur les médias numériques en tenant compte du cadre juridique et des enjeux économiques',
                    'Référencer les services en ligne de l\'organisation et mesurer leur visibilité',
                    'Participer à l\'évolution d\'un site Web exploitant les données de l\'organisation'
                ]
            },
            {
                label: 'Travailler en mode projet',
                items: [
                    'Analyser les objectifs et les modalités d\'organisation d\'un projet',
                    'Planifier les activités',
                    'Évaluer les indicateurs de suivi d\'un projet et analyser les écarts'
                ]
            },
            {
                label: 'Mettre à disposition des utilisateurs un service informatique',
                items: [
                    'Réaliser les tests d\'intégration et d\'acceptation d\'un service',
                    'Déployer un service',
                    'Accompagner les utilisateurs dans la mise en place d\'un service'
                ]
            },
            {
                label: 'Organiser son développement professionnel',
                items: [
                    'Mettre en place son environnement d\'apprentissage personnel',
                    'Mettre en œuvre des outils et stratégies de veille informationnelle',
                    'Gérer son identité professionnelle',
                    'Développer son projet professionnel'
                ]
            }
        ],
        groups: [
            {
                groupTitle: 'Réalisation en cours de formation',
                rows: [
                    {
                        intitule: 'Infrastructure Active Directory sécurisée avec segmentation VLAN (Projet principal E5)',
                        productions: 'Windows Server 2022 (AD DS, DNS, DHCP, OU, GPO), pare-feu OPNsense (3 VLAN : Direction, Informatique, Invités), plan d\'adressage IP, schéma réseau, maquette virtualisée (VMware/VirtualBox)',
                        periode: 'En cours de formation',
                        checks: [true, false, false, true, true, false]
                    },
                    {
                        intitule: 'Conception du portfolio professionnel BTS SIO SISR',
                        productions: 'Site web portfolio (HTML, CSS, JavaScript), présentation du CFA Ingetis Paris, fiches de situations professionnelles E5 et tableau de synthèse',
                        periode: 'En cours de formation',
                        checks: [false, false, true, false, false, true]
                    },
                    {
                        intitule: 'Veille technologique structurée (IA générative IT & durcissement Active Directory / Zero Trust)',
                        productions: 'Fiches d\'analyse thématiques, suivi des bulletins CERT-FR, guides ANSSI, Microsoft Learn, IT-Connect et frise méthodologique',
                        periode: 'En cours de formation',
                        checks: [false, false, false, false, false, true]
                    }
                ]
            },
            {
                groupTitle: 'Réalisations en milieu professionnel en cours de première année',
                rows: [
                    {
                        intitule: 'Stage chez Prestaclic — Support informatique et administration systèmes & réseaux',
                        productions: 'Traitement des appels clients (Wazo), qualification et escalade des incidents (Slack), dépannage à distance (NinjaOne, Atera), migration de comptes vers Azure AD, configuration pare-feu OPNsense',
                        periode: '29/06/AA au 31/07/AA',
                        checks: [true, true, false, false, true, false]
                    }
                ]
            },
            {
                groupTitle: 'Réalisations en milieu professionnel en cours de seconde année',
                rows: [
                    {
                        intitule: 'Stage au Cabinet d\'Avocat Maître NGANGA — Support informatique & gestion de tickets',
                        productions: 'Enregistrement, qualification des incidents, escalade des demandes techniques et suivi des tickets utilisateurs sous GLPI',
                        periode: '02/11/AA au 04/12/AA',
                        checks: [true, true, false, false, false, false]
                    }
                ]
            }
        ]
    },

    /* ----------------------------------------------------------------------
       6. VEILLE TECHNOLOGIQUE (2 AXES PRIORITAIRES + CHRONOLOGIE MÉTHODOLOGIQUE)
       ---------------------------------------------------------------------- */
    veille: [
        {
            axe: 'Intelligence Artificielle',
            date: '2025 — 2026',
            title: 'IA générative et automatisation pour l\'administration IT',
            resume: 'Intégration des assistants IA dans les outils d\'administration : génération et vérification de scripts PowerShell/Bash, aide au diagnostic d\'incidents, rédaction de procédures et tri automatisé de tickets support.',
            sources: 'Microsoft Learn, IT-Connect, LeMagIT, blogs techniques PowerShell',
            impact: 'Gain de productivité sur le support N1/N2 et l\'automatisation des tâches répétitives, tout en imposant de nouvelles règles de confidentialité pour éviter la fuite de données internes.',
            interet: 'Accélérer la montée en compétence sur le scripting d\'administration et maîtriser les bonnes pratiques d\'usage sécurisé de l\'IA en entreprise.'
        },
        {
            axe: 'Cybersécurité & AD',
            date: '2025 — 2026',
            title: 'Durcissement Active Directory et modèle Zero Trust',
            resume: 'Évolution des menaces ciblant les annuaires d\'entreprise (Kerberoasting, élévation de privilèges, ransomwares) et application des recommandations de cloisonnement, du moindre privilège (tiering) et de la segmentation VLAN.',
            sources: 'CERT-FR, Guides ANSSI (Active Directory), Cybermalveillance.gouv.fr',
            impact: 'Les PME doivent isoler les flux d\'administration, limiter les comptes à privilèges et segmenter leurs réseaux internes pour contenir toute compromission.',
            interet: 'Directement appliqué dans mon projet principal E5 (Active Directory, GPO restrictives et séparation des VLAN Direction / Informatique / Invités sous OPNsense).'
        }
    ],

    veilleTimeline: [
        {
            date: 'Étape 1 · Outils & flux',
            title: 'Centralisation des sources',
            detail: 'Agrégation RSS et alertes ciblées sur CERT-FR, ANSSI, Microsoft Learn, IT-Connect et LeMagIT.'
        },
        {
            date: 'Étape 2 · Axe IA & IT',
            title: 'Automatisation & scripting',
            detail: 'Tests et évaluation critique des assistants IA pour PowerShell, l\'assistance support et la documentation.'
        },
        {
            date: 'Étape 3 · Axe Sécurité AD',
            title: 'Bulletins & durcissement',
            detail: 'Suivi hebdomadaire des vulnérabilités Active Directory et des bonnes pratiques Zero Trust / cloisonnement.'
        },
        {
            date: 'Étape 4 · Capitalisation',
            title: 'Application au projet E5',
            detail: 'Intégration des recommandations ANSSI (GPO, moindre privilège, VLAN OPNsense) et rédaction des synthèses.'
        }
    ]
};
