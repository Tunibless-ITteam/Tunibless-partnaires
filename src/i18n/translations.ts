export type Language = 'ar' | 'fr' | 'en';

export const translations = {
  ar: {
    // Common
    appName: 'TuniBless',
    appDescription: 'نظام إدارة الشراكات',
    loading: 'جاري التحميل...',
    save: 'حفظ',
    cancel: 'إلغاء',
    delete: 'حذف',
    edit: 'تعديل',
    add: 'إضافة',
    search: 'بحث',
    filter: 'تصفية',
    export: 'تصدير',
    print: 'طباعة',
    actions: 'الإجراءات',
    confirm: 'تأكيد',
    back: 'رجوع',
    next: 'التالي',
    submit: 'إرسال',
    close: 'إغلاق',
    yes: 'نعم',
    no: 'لا',
    
    // Auth
    login: 'تسجيل الدخول',
    logout: 'تسجيل الخروج',
    register: 'إنشاء حساب',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    confirmPassword: 'تأكيد كلمة المرور',
    fullName: 'الاسم الكامل',
    forgotPassword: 'نسيت كلمة المرور؟',
    noAccount: 'ليس لديك حساب؟',
    hasAccount: 'لديك حساب بالفعل؟',
    loginSuccess: 'تم تسجيل الدخول بنجاح',
    registerSuccess: 'تم إنشاء الحساب بنجاح',
    loginError: 'خطأ في تسجيل الدخول',
    registerError: 'خطأ في إنشاء الحساب',
    invalidCredentials: 'بيانات الدخول غير صحيحة',
    
    // Navigation
    dashboard: 'لوحة التحكم',
    partnerships: 'الشراكات',
    addPartnership: 'إضافة شراكة',
    users: 'المستخدمين',
    settings: 'الإعدادات',
    profile: 'الملف الشخصي',
    
    // Dashboard
    totalPartnerships: 'إجمالي الشراكات',
    activePartnerships: 'الشراكات النشطة',
    expiredPartnerships: 'الشراكات المنتهية',
    pendingRenewal: 'قيد التجديد',
    recentPartnerships: 'الشراكات الأخيرة',
    
    // Partnerships
    partnerName: 'اسم الشريك',
    partnerLogo: 'شعار الشريك',
    partnershipType: 'نوع الشراكة',
    startDate: 'تاريخ البداية',
    endDate: 'تاريخ النهاية',
    duration: 'المدة',
    durationMonths: 'المدة (بالأشهر)',
    status: 'الحالة',
    contractText: 'نص العقد',
    signatureDate: 'تاريخ التوقيع',
    notes: 'ملاحظات',
    uploadLogo: 'رفع الشعار',
    viewContract: 'عرض العقد',
    generateContract: 'إنشاء العقد',
    downloadPdf: 'تحميل PDF',
    noPartnerships: 'لا توجد شراكات',
    addFirstPartnership: 'أضف شراكتك الأولى',
    partnershipCreated: 'تم إنشاء الشراكة بنجاح',
    partnershipUpdated: 'تم تحديث الشراكة بنجاح',
    partnershipDeleted: 'تم حذف الشراكة بنجاح',
    confirmDelete: 'هل أنت متأكد من حذف هذه الشراكة؟',
    
    // Partnership Types
    financial: 'مالية',
    technical: 'تقنية',
    media: 'إعلامية',
    strategic: 'استراتيجية',
    educational: 'تعليمية',
    other: 'أخرى',
    
    // Partnership Status
    active: 'نشطة',
    expired: 'منتهية',
    pending_renewal: 'قيد التجديد',
    draft: 'مسودة',
    
    // Users
    role: 'الدور',
    admin: 'مدير',
    editor: 'محرر',
    addUser: 'إضافة مستخدم',
    userAdded: 'تم إضافة المستخدم بنجاح',
    userUpdated: 'تم تحديث المستخدم بنجاح',
    userDeleted: 'تم حذف المستخدم بنجاح',
    noUsers: 'لا يوجد مستخدمين',
    
    // Contract
    contractTitle: 'عقد شراكة',
    betweenParties: 'بين الطرفين',
    firstParty: 'الطرف الأول',
    secondParty: 'الطرف الثاني',
    contractTerms: 'شروط العقد',
    signatures: 'التوقيعات',
    date: 'التاريخ',
    
    // Settings
    language: 'اللغة',
    arabic: 'العربية',
    french: 'الفرنسية',
    english: 'الإنجليزية',
    theme: 'المظهر',
    light: 'فاتح',
    dark: 'داكن',
    
    // Errors
    errorOccurred: 'حدث خطأ',
    tryAgain: 'حاول مرة أخرى',
    unauthorized: 'غير مصرح',
    notFound: 'غير موجود',
    
    // Validation
    required: 'هذا الحقل مطلوب',
    invalidEmail: 'البريد الإلكتروني غير صالح',
    passwordTooShort: 'كلمة المرور قصيرة جداً',
    passwordsNotMatch: 'كلمات المرور غير متطابقة',
  },
  
  fr: {
    // Common
    appName: 'TuniBless',
    appDescription: 'Système de gestion des partenariats',
    loading: 'Chargement...',
    save: 'Enregistrer',
    cancel: 'Annuler',
    delete: 'Supprimer',
    edit: 'Modifier',
    add: 'Ajouter',
    search: 'Rechercher',
    filter: 'Filtrer',
    export: 'Exporter',
    print: 'Imprimer',
    actions: 'Actions',
    confirm: 'Confirmer',
    back: 'Retour',
    next: 'Suivant',
    submit: 'Soumettre',
    close: 'Fermer',
    yes: 'Oui',
    no: 'Non',
    
    // Auth
    login: 'Connexion',
    logout: 'Déconnexion',
    register: 'Créer un compte',
    email: 'Email',
    password: 'Mot de passe',
    confirmPassword: 'Confirmer le mot de passe',
    fullName: 'Nom complet',
    forgotPassword: 'Mot de passe oublié?',
    noAccount: "Vous n'avez pas de compte?",
    hasAccount: 'Vous avez déjà un compte?',
    loginSuccess: 'Connexion réussie',
    registerSuccess: 'Compte créé avec succès',
    loginError: 'Erreur de connexion',
    registerError: 'Erreur lors de la création du compte',
    invalidCredentials: 'Identifiants invalides',
    
    // Navigation
    dashboard: 'Tableau de bord',
    partnerships: 'Partenariats',
    addPartnership: 'Ajouter un partenariat',
    users: 'Utilisateurs',
    settings: 'Paramètres',
    profile: 'Profil',
    
    // Dashboard
    totalPartnerships: 'Total des partenariats',
    activePartnerships: 'Partenariats actifs',
    expiredPartnerships: 'Partenariats expirés',
    pendingRenewal: 'En attente de renouvellement',
    recentPartnerships: 'Partenariats récents',
    
    // Partnerships
    partnerName: 'Nom du partenaire',
    partnerLogo: 'Logo du partenaire',
    partnershipType: 'Type de partenariat',
    startDate: 'Date de début',
    endDate: 'Date de fin',
    duration: 'Durée',
    durationMonths: 'Durée (en mois)',
    status: 'Statut',
    contractText: 'Texte du contrat',
    signatureDate: 'Date de signature',
    notes: 'Notes',
    uploadLogo: 'Télécharger le logo',
    viewContract: 'Voir le contrat',
    generateContract: 'Générer le contrat',
    downloadPdf: 'Télécharger PDF',
    noPartnerships: 'Aucun partenariat',
    addFirstPartnership: 'Ajoutez votre premier partenariat',
    partnershipCreated: 'Partenariat créé avec succès',
    partnershipUpdated: 'Partenariat mis à jour avec succès',
    partnershipDeleted: 'Partenariat supprimé avec succès',
    confirmDelete: 'Êtes-vous sûr de vouloir supprimer ce partenariat?',
    
    // Partnership Types
    financial: 'Financier',
    technical: 'Technique',
    media: 'Médiatique',
    strategic: 'Stratégique',
    educational: 'Éducatif',
    other: 'Autre',
    
    // Partnership Status
    active: 'Actif',
    expired: 'Expiré',
    pending_renewal: 'En attente de renouvellement',
    draft: 'Brouillon',
    
    // Users
    role: 'Rôle',
    admin: 'Administrateur',
    editor: 'Éditeur',
    addUser: 'Ajouter un utilisateur',
    userAdded: 'Utilisateur ajouté avec succès',
    userUpdated: 'Utilisateur mis à jour avec succès',
    userDeleted: 'Utilisateur supprimé avec succès',
    noUsers: 'Aucun utilisateur',
    
    // Contract
    contractTitle: 'Contrat de partenariat',
    betweenParties: 'Entre les parties',
    firstParty: 'Première partie',
    secondParty: 'Deuxième partie',
    contractTerms: 'Termes du contrat',
    signatures: 'Signatures',
    date: 'Date',
    
    // Settings
    language: 'Langue',
    arabic: 'Arabe',
    french: 'Français',
    english: 'Anglais',
    theme: 'Thème',
    light: 'Clair',
    dark: 'Sombre',
    
    // Errors
    errorOccurred: 'Une erreur est survenue',
    tryAgain: 'Réessayer',
    unauthorized: 'Non autorisé',
    notFound: 'Non trouvé',
    
    // Validation
    required: 'Ce champ est requis',
    invalidEmail: 'Email invalide',
    passwordTooShort: 'Mot de passe trop court',
    passwordsNotMatch: 'Les mots de passe ne correspondent pas',
  },
  
  en: {
    // Common
    appName: 'TuniBless',
    appDescription: 'Partnership Management System',
    loading: 'Loading...',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    edit: 'Edit',
    add: 'Add',
    search: 'Search',
    filter: 'Filter',
    export: 'Export',
    print: 'Print',
    actions: 'Actions',
    confirm: 'Confirm',
    back: 'Back',
    next: 'Next',
    submit: 'Submit',
    close: 'Close',
    yes: 'Yes',
    no: 'No',
    
    // Auth
    login: 'Login',
    logout: 'Logout',
    register: 'Create Account',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    fullName: 'Full Name',
    forgotPassword: 'Forgot Password?',
    noAccount: "Don't have an account?",
    hasAccount: 'Already have an account?',
    loginSuccess: 'Login successful',
    registerSuccess: 'Account created successfully',
    loginError: 'Login error',
    registerError: 'Error creating account',
    invalidCredentials: 'Invalid credentials',
    
    // Navigation
    dashboard: 'Dashboard',
    partnerships: 'Partnerships',
    addPartnership: 'Add Partnership',
    users: 'Users',
    settings: 'Settings',
    profile: 'Profile',
    
    // Dashboard
    totalPartnerships: 'Total Partnerships',
    activePartnerships: 'Active Partnerships',
    expiredPartnerships: 'Expired Partnerships',
    pendingRenewal: 'Pending Renewal',
    recentPartnerships: 'Recent Partnerships',
    
    // Partnerships
    partnerName: 'Partner Name',
    partnerLogo: 'Partner Logo',
    partnershipType: 'Partnership Type',
    startDate: 'Start Date',
    endDate: 'End Date',
    duration: 'Duration',
    durationMonths: 'Duration (months)',
    status: 'Status',
    contractText: 'Contract Text',
    signatureDate: 'Signature Date',
    notes: 'Notes',
    uploadLogo: 'Upload Logo',
    viewContract: 'View Contract',
    generateContract: 'Generate Contract',
    downloadPdf: 'Download PDF',
    noPartnerships: 'No partnerships',
    addFirstPartnership: 'Add your first partnership',
    partnershipCreated: 'Partnership created successfully',
    partnershipUpdated: 'Partnership updated successfully',
    partnershipDeleted: 'Partnership deleted successfully',
    confirmDelete: 'Are you sure you want to delete this partnership?',
    
    // Partnership Types
    financial: 'Financial',
    technical: 'Technical',
    media: 'Media',
    strategic: 'Strategic',
    educational: 'Educational',
    other: 'Other',
    
    // Partnership Status
    active: 'Active',
    expired: 'Expired',
    pending_renewal: 'Pending Renewal',
    draft: 'Draft',
    
    // Users
    role: 'Role',
    admin: 'Admin',
    editor: 'Editor',
    addUser: 'Add User',
    userAdded: 'User added successfully',
    userUpdated: 'User updated successfully',
    userDeleted: 'User deleted successfully',
    noUsers: 'No users',
    
    // Contract
    contractTitle: 'Partnership Contract',
    betweenParties: 'Between the Parties',
    firstParty: 'First Party',
    secondParty: 'Second Party',
    contractTerms: 'Contract Terms',
    signatures: 'Signatures',
    date: 'Date',
    
    // Settings
    language: 'Language',
    arabic: 'Arabic',
    french: 'French',
    english: 'English',
    theme: 'Theme',
    light: 'Light',
    dark: 'Dark',
    
    // Errors
    errorOccurred: 'An error occurred',
    tryAgain: 'Try again',
    unauthorized: 'Unauthorized',
    notFound: 'Not found',
    
    // Validation
    required: 'This field is required',
    invalidEmail: 'Invalid email',
    passwordTooShort: 'Password too short',
    passwordsNotMatch: 'Passwords do not match',
  },
} as const;

export type TranslationKey = keyof typeof translations.ar;
