import type { Language } from './i18n';

export interface AccountI18n {
  dashboard: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    h1: string;
    subtitle: string;
    loading: string;
    newCalc: string;
    monthlyAnalytics: string;
    accountSettings: string;
    searchPlaceholder: string;
    sortLabel: string;
    newest: string;
    oldest: string;
    loadingCalcs: string;
    emptyTitle: string;
    emptyBody: string;
    goToCalc: string;
    fetchError: string;
    noRoommateDetails: string;
    methodEqual: string;
    methodSize: string;
    methodWeighted: string;
    rentLabel: string;
    utilLabel: string;
    totalLabel: string;
    savedOn: string;
    clickDetails: string;
    renameBtn: string;
    deleteBtn: string;
    roommateDetailsTitle: string;
    renamePrompt: string;
    emptyTitleErr: string;
    renameSuccess: string;
    renameErr: string;
    copySuffix: string;
    dupSuccess: string;
    dupErr: string;
    deleteConfirm: string;
    deleteSuccess: string;
    deleteErr: string;
  };
  history: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    h1: string;
    subtitle: string;
    backToDashboard: string;
    loadingData: string;
    thisMonth: string;
    lastMonth: string;
    totalMonthlyRent: string;
    sumRent: string;
    totalUtilities: string;
    sumUtil: string;
    timelineTitle: string;
    emptyTitle: string;
    emptyBody: string;
    goToCalc: string;
    calcSingular: string;
    calcPlural: string;
    rentWord: string;
    utilWord: string;
    totalWord: string;
    savedLabel: string;
    detailsLabel: string;
    roommatesSuffix: string;
    splitSuffix: string;
    noRoommateDetails: string;
  };
  profile: {
    metaTitle: string;
    metaDesc: string;
    eyebrow: string;
    h1: string;
    subtitle: string;
    toDashboard: string;
    personalInfoTitle: string;
    emailLabel: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    usernameLabel: string;
    usernamePlaceholder: string;
    saveChangesBtn: string;
    savingBtn: string;
    securityTitle: string;
    newPasswordLabel: string;
    confirmPasswordLabel: string;
    updatePasswordBtn: string;
    updatingBtn: string;
    dangerZoneTitle: string;
    dangerZoneBody: string;
    deleteAccountBtn: string;
    resetAccepted: string;
    profileUpdated: string;
    profileUpdateErr: string;
    passwordsMismatch: string;
    passwordUpdated: string;
    passwordUpdateErr: string;
    deleteWarn1: string;
    deleteWarn2: string;
    accountDeleted: string;
    accountDeleteErr: string;
  };
}

export const ACCOUNT_I18N: Record<Language, AccountI18n> = {
  en: {
    dashboard: {
      metaTitle: 'Dashboard — Saved Calculations | RentDivider',
      metaDesc: 'Manage your saved rent split calculations, search, rename, duplicate or delete them.',
      eyebrow: 'User Area',
      h1: 'Calculations Dashboard',
      subtitle: 'Manage and view all your saved rent split calculations.',
      loading: 'Loading...',
      newCalc: 'New Calculation',
      monthlyAnalytics: 'Monthly Analytics',
      accountSettings: 'Account Settings',
      searchPlaceholder: 'Search calculations...',
      sortLabel: 'Sort:',
      newest: 'Newest First',
      oldest: 'Oldest First',
      loadingCalcs: 'Loading calculations...',
      emptyTitle: 'No calculations saved yet',
      emptyBody: 'Run a split rent calculation on the home page and click "Save" to keep track of your properties.',
      goToCalc: 'Go to Calculator',
      fetchError: 'Failed to fetch calculations.',
      noRoommateDetails: 'No roommate details available.',
      methodEqual: 'Equal',
      methodSize: 'Size',
      methodWeighted: 'Weighted',
      rentLabel: 'Rent',
      utilLabel: 'Util',
      totalLabel: 'Total',
      savedOn: 'Saved on',
      clickDetails: 'Click to view details',
      renameBtn: 'Rename',
      deleteBtn: 'Delete',
      roommateDetailsTitle: 'Roommate Rent Details',
      renamePrompt: 'Rename calculation:',
      emptyTitleErr: 'Calculation title cannot be empty.',
      renameSuccess: 'Calculation renamed successfully.',
      renameErr: 'Failed to rename calculation.',
      copySuffix: '(Copy)',
      dupSuccess: 'Calculation duplicated successfully.',
      dupErr: 'Failed to duplicate calculation.',
      deleteConfirm: 'Are you sure you want to delete "{title}"?',
      deleteSuccess: 'Calculation deleted successfully.',
      deleteErr: 'Failed to delete calculation.',
    },
    history: {
      metaTitle: 'History & Analytics | RentDivider',
      metaDesc: 'View monthly history, analytics, and trends of your saved roommate rent splits.',
      eyebrow: 'History & Trends',
      h1: 'Monthly History',
      subtitle: 'Historical overview of your properties and monthly splits.',
      backToDashboard: 'Back to Dashboard',
      loadingData: 'Loading history data...',
      thisMonth: 'This Month',
      lastMonth: 'Last Month',
      totalMonthlyRent: 'Total Monthly Rent',
      sumRent: 'Sum of all rent contracts',
      totalUtilities: 'Total Utilities',
      sumUtil: 'Sum of all utility costs',
      timelineTitle: 'Timeline Groupings',
      emptyTitle: 'No history available',
      emptyBody: 'Run and save calculations first to see analytics grouped by month.',
      goToCalc: 'Go to Calculator',
      calcSingular: 'calculation',
      calcPlural: 'calculations',
      rentWord: 'rent',
      utilWord: 'utilities',
      totalWord: 'Total',
      savedLabel: 'Saved',
      detailsLabel: 'Details',
      roommatesSuffix: 'Roommates',
      splitSuffix: 'Split',
      noRoommateDetails: 'No roommate details available.',
    },
    profile: {
      metaTitle: 'Profile Settings | RentDivider',
      metaDesc: 'Manage your account profile settings, update username or update password.',
      eyebrow: 'Settings',
      h1: 'Profile Settings',
      subtitle: 'Manage your personal information and security.',
      toDashboard: 'To Dashboard',
      personalInfoTitle: 'Personal Information',
      emailLabel: 'Email Address',
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Your full name',
      usernameLabel: 'Username',
      usernamePlaceholder: 'username',
      saveChangesBtn: 'Save Changes',
      savingBtn: 'Saving...',
      securityTitle: 'Security',
      newPasswordLabel: 'New Password',
      confirmPasswordLabel: 'Confirm Password',
      updatePasswordBtn: 'Update Password',
      updatingBtn: 'Updating...',
      dangerZoneTitle: 'Danger Zone',
      dangerZoneBody: 'Deleting your account will permanently delete all your saved roommate rent splits and profile details. This cannot be undone.',
      deleteAccountBtn: 'Delete Account & Calculations',
      resetAccepted: 'Password reset link accepted. Please enter your new password below.',
      profileUpdated: 'Profile details updated successfully.',
      profileUpdateErr: 'Failed to update profile settings.',
      passwordsMismatch: 'Passwords do not match.',
      passwordUpdated: 'Password updated successfully.',
      passwordUpdateErr: 'Failed to update password.',
      deleteWarn1: 'WARNING: Deleting your account will permanently delete all your calculations and profile data. This cannot be undone. Are you sure you want to proceed?',
      deleteWarn2: 'Final confirmation: Click OK to delete your data completely.',
      accountDeleted: 'Your calculations and profile data have been completely deleted. We will now log you out.',
      accountDeleteErr: 'Failed to delete account data.',
    },
  },

  es: {
    dashboard: {
      metaTitle: 'Panel — Cálculos Guardados | RentDivider',
      metaDesc: 'Gestiona tus cálculos de alquiler guardados: busca, renombra, duplica o elimínalos.',
      eyebrow: 'Área de Usuario',
      h1: 'Panel de Cálculos',
      subtitle: 'Gestiona y consulta todos tus cálculos de alquiler guardados.',
      loading: 'Cargando...',
      newCalc: 'Nuevo Cálculo',
      monthlyAnalytics: 'Analítica Mensual',
      accountSettings: 'Ajustes de Cuenta',
      searchPlaceholder: 'Buscar cálculos...',
      sortLabel: 'Ordenar:',
      newest: 'Más recientes',
      oldest: 'Más antiguos',
      loadingCalcs: 'Cargando cálculos...',
      emptyTitle: 'Aún no hay cálculos guardados',
      emptyBody: 'Realiza un cálculo en la página principal y haz clic en "Guardar" para llevar el control.',
      goToCalc: 'Ir a la Calculadora',
      fetchError: 'Error al cargar los cálculos.',
      noRoommateDetails: 'No hay detalles de compañeros disponibles.',
      methodEqual: 'Igual',
      methodSize: 'Tamaño',
      methodWeighted: 'Ponderado',
      rentLabel: 'Alq.',
      utilLabel: 'Serv.',
      totalLabel: 'Total',
      savedOn: 'Guardado el',
      clickDetails: 'Clic para ver detalles',
      renameBtn: 'Renombrar',
      deleteBtn: 'Eliminar',
      roommateDetailsTitle: 'Detalles por Compañero',
      renamePrompt: 'Renombrar cálculo:',
      emptyTitleErr: 'El título del cálculo no puede estar vacío.',
      renameSuccess: 'Cálculo renombrado correctamente.',
      renameErr: 'Error al renombrar el cálculo.',
      copySuffix: '(Copia)',
      dupSuccess: 'Cálculo duplicado correctamente.',
      dupErr: 'Error al duplicar el cálculo.',
      deleteConfirm: '¿Seguro que deseas eliminar "{title}"?',
      deleteSuccess: 'Cálculo eliminado correctamente.',
      deleteErr: 'Error al eliminar el cálculo.',
    },
    history: {
      metaTitle: 'Historial y Analítica | RentDivider',
      metaDesc: 'Consulta el historial mensual, analítica y evolución de tus repartos de alquiler guardados.',
      eyebrow: 'Historial y Tendencias',
      h1: 'Historial Mensual',
      subtitle: 'Resumen histórico de tus viviendas y repartos mensuales.',
      backToDashboard: 'Volver al Panel',
      loadingData: 'Cargando historial...',
      thisMonth: 'Este Mes',
      lastMonth: 'Mes Pasado',
      totalMonthlyRent: 'Alquiler Mensual Total',
      sumRent: 'Suma de todos los alquileres',
      totalUtilities: 'Total Servicios',
      sumUtil: 'Suma de todos los servicios',
      timelineTitle: 'Agrupación Cronológica',
      emptyTitle: 'Sin historial disponible',
      emptyBody: 'Guarda cálculos primero para ver la analítica agrupada por mes.',
      goToCalc: 'Ir a la Calculadora',
      calcSingular: 'cálculo',
      calcPlural: 'cálculos',
      rentWord: 'alquiler',
      utilWord: 'servicios',
      totalWord: 'Total',
      savedLabel: 'Guardado',
      detailsLabel: 'Detalles',
      roommatesSuffix: 'Compañeros',
      splitSuffix: 'División',
      noRoommateDetails: 'No hay detalles de compañeros disponibles.',
    },
    profile: {
      metaTitle: 'Ajustes de Perfil | RentDivider',
      metaDesc: 'Gestiona la configuración de tu perfil, nombre de usuario o contraseña.',
      eyebrow: 'Ajustes',
      h1: 'Ajustes de Perfil',
      subtitle: 'Gestiona tu información personal y seguridad.',
      toDashboard: 'Ir al Panel',
      personalInfoTitle: 'Información Personal',
      emailLabel: 'Correo Electrónico',
      fullNameLabel: 'Nombre Completo',
      fullNamePlaceholder: 'Tu nombre completo',
      usernameLabel: 'Usuario',
      usernamePlaceholder: 'usuario',
      saveChangesBtn: 'Guardar Cambios',
      savingBtn: 'Guardando...',
      securityTitle: 'Seguridad',
      newPasswordLabel: 'Nueva Contraseña',
      confirmPasswordLabel: 'Confirmar Contraseña',
      updatePasswordBtn: 'Actualizar Contraseña',
      updatingBtn: 'Actualizando...',
      dangerZoneTitle: 'Zona de Peligro',
      dangerZoneBody: 'Eliminar tu cuenta borrará permanentemente todos tus cálculos guardados y datos de perfil. Esta acción no se puede deshacer.',
      deleteAccountBtn: 'Eliminar Cuenta y Cálculos',
      resetAccepted: 'Enlace de recuperación aceptado. Introduce tu nueva contraseña abajo.',
      profileUpdated: 'Perfil actualizado correctamente.',
      profileUpdateErr: 'Error al actualizar el perfil.',
      passwordsMismatch: 'Las contraseñas no coinciden.',
      passwordUpdated: 'Contraseña actualizada correctamente.',
      passwordUpdateErr: 'Error al actualizar la contraseña.',
      deleteWarn1: 'ADVERTENCIA: Eliminar tu cuenta borrará permanentemente todos tus cálculos y datos de perfil. ¿Seguro que deseas continuar?',
      deleteWarn2: 'Confirmación final: Pulsa Aceptar para eliminar tus datos por completo.',
      accountDeleted: 'Tus cálculos y datos de perfil han sido eliminados. Cerraremos tu sesión ahora.',
      accountDeleteErr: 'Error al eliminar los datos de la cuenta.',
    },
  },

  fr: {
    dashboard: {
      metaTitle: 'Tableau de bord — Calculs Enregistrés | RentDivider',
      metaDesc: 'Gérez vos calculs de loyer enregistrés : recherchez, renommez, dupliquez ou supprimez-les.',
      eyebrow: 'Espace Utilisateur',
      h1: 'Tableau de bord des Calculs',
      subtitle: 'Gérez et consultez tous vos calculs de loyer enregistrés.',
      loading: 'Chargement...',
      newCalc: 'Nouveau Calcul',
      monthlyAnalytics: 'Analytique Mensuelle',
      accountSettings: 'Paramètres du Compte',
      searchPlaceholder: 'Rechercher des calculs...',
      sortLabel: 'Trier :',
      newest: 'Plus récents',
      oldest: 'Plus anciens',
      loadingCalcs: 'Chargement des calculs...',
      emptyTitle: 'Aucun calcul enregistré',
      emptyBody: 'Effectuez un calcul sur la page d’accueil et cliquez sur « Enregistrer » pour le suivre ici.',
      goToCalc: 'Aller au Calculateur',
      fetchError: 'Échec du chargement des calculs.',
      noRoommateDetails: 'Aucun détail de colocataire disponible.',
      methodEqual: 'Égal',
      methodSize: 'Surface',
      methodWeighted: 'Pondéré',
      rentLabel: 'Loyer',
      utilLabel: 'Charg.',
      totalLabel: 'Total',
      savedOn: 'Enregistré le',
      clickDetails: 'Cliquer pour voir les détails',
      renameBtn: 'Renommer',
      deleteBtn: 'Supprimer',
      roommateDetailsTitle: 'Détails par Colocataire',
      renamePrompt: 'Renommer le calcul :',
      emptyTitleErr: 'Le titre du calcul ne peut pas être vide.',
      renameSuccess: 'Calcul renommé avec succès.',
      renameErr: 'Échec du renommage du calcul.',
      copySuffix: '(Copie)',
      dupSuccess: 'Calcul dupliqué avec succès.',
      dupErr: 'Échec de la duplication du calcul.',
      deleteConfirm: 'Voulez-vous vraiment supprimer « {title} » ?',
      deleteSuccess: 'Calcul supprimé avec succès.',
      deleteErr: 'Échec de la suppression du calcul.',
    },
    history: {
      metaTitle: 'Historique & Analytique | RentDivider',
      metaDesc: 'Consultez l’historique mensuel, les statistiques et l’évolution de vos répartitions de loyer.',
      eyebrow: 'Historique & Tendances',
      h1: 'Historique Mensuel',
      subtitle: 'Aperçu historique de vos logements et répartitions mensuelles.',
      backToDashboard: 'Retour au Tableau de bord',
      loadingData: 'Chargement de l’historique...',
      thisMonth: 'Ce Mois-ci',
      lastMonth: 'Mois Dernier',
      totalMonthlyRent: 'Loyer Mensuel Total',
      sumRent: 'Somme de tous les loyers',
      totalUtilities: 'Total Charges',
      sumUtil: 'Somme de toutes les charges',
      timelineTitle: 'Regroupement Chronologique',
      emptyTitle: 'Aucun historique disponible',
      emptyBody: 'Enregistrez d’abord des calculs pour consulter les statistiques mensuelles.',
      goToCalc: 'Aller au Calculateur',
      calcSingular: 'calcul',
      calcPlural: 'calculs',
      rentWord: 'loyer',
      utilWord: 'charges',
      totalWord: 'Total',
      savedLabel: 'Enregistré',
      detailsLabel: 'Détails',
      roommatesSuffix: 'Colocataires',
      splitSuffix: 'Répartition',
      noRoommateDetails: 'Aucun détail de colocataire disponible.',
    },
    profile: {
      metaTitle: 'Paramètres du Profil | RentDivider',
      metaDesc: 'Gérez les paramètres de votre profil, votre nom d’utilisateur ou votre mot de passe.',
      eyebrow: 'Paramètres',
      h1: 'Paramètres du Profil',
      subtitle: 'Gérez vos informations personnelles et votre sécurité.',
      toDashboard: 'Tableau de bord',
      personalInfoTitle: 'Informations Personnelles',
      emailLabel: 'Adresse E-mail',
      fullNameLabel: 'Nom Complet',
      fullNamePlaceholder: 'Votre nom complet',
      usernameLabel: 'Nom d’utilisateur',
      usernamePlaceholder: 'utilisateur',
      saveChangesBtn: 'Enregistrer',
      savingBtn: 'Enregistrement...',
      securityTitle: 'Sécurité',
      newPasswordLabel: 'Nouveau Mot de passe',
      confirmPasswordLabel: 'Confirmer le Mot de passe',
      updatePasswordBtn: 'Mettre à jour',
      updatingBtn: 'Mise à jour...',
      dangerZoneTitle: 'Zone de Danger',
      dangerZoneBody: 'La suppression de votre compte effacera définitivement tous vos calculs enregistrés et votre profil. Cette action est irréversible.',
      deleteAccountBtn: 'Supprimer le Compte et les Calculs',
      resetAccepted: 'Lien de réinitialisation accepté. Saisissez votre nouveau mot de passe ci-dessous.',
      profileUpdated: 'Profil mis à jour avec succès.',
      profileUpdateErr: 'Échec de la mise à jour du profil.',
      passwordsMismatch: 'Les mots de passe ne correspondent pas.',
      passwordUpdated: 'Mot de passe mis à jour avec succès.',
      passwordUpdateErr: 'Échec de la mise à jour du mot de passe.',
      deleteWarn1: 'ATTENTION : La suppression de votre compte effacera définitivement tous vos calculs et données. Continuer ?',
      deleteWarn2: 'Confirmation finale : Cliquez sur OK pour supprimer toutes vos données.',
      accountDeleted: 'Vos calculs et données de profil ont été supprimés. Déconnexion en cours...',
      accountDeleteErr: 'Échec de la suppression du compte.',
    },
  },

  de: {
    dashboard: {
      metaTitle: 'Dashboard — Gespeicherte Berechnungen | RentDivider',
      metaDesc: 'Verwalte deine gespeicherten Mietberechnungen: suchen, umbenennen, duplizieren oder löschen.',
      eyebrow: 'Benutzerbereich',
      h1: 'Berechnungs-Dashboard',
      subtitle: 'Verwalte und prüfe alle deine gespeicherten Mietaufteilungen.',
      loading: 'Wird geladen...',
      newCalc: 'Neue Berechnung',
      monthlyAnalytics: 'Monatsanalyse',
      accountSettings: 'Kontoeinstellungen',
      searchPlaceholder: 'Berechnungen suchen...',
      sortLabel: 'Sortieren:',
      newest: 'Neueste zuerst',
      oldest: 'Älteste zuerst',
      loadingCalcs: 'Berechnungen werden geladen...',
      emptyTitle: 'Noch keine Berechnungen gespeichert',
      emptyBody: 'Erstelle eine Mietaufteilung auf der Startseite und klicke auf „Speichern“.',
      goToCalc: 'Zum Mietrechner',
      fetchError: 'Berechnungen konnten nicht geladen werden.',
      noRoommateDetails: 'Keine Mitbewohner-Details verfügbar.',
      methodEqual: 'Gleich',
      methodSize: 'Größe',
      methodWeighted: 'Gewichtet',
      rentLabel: 'Miete',
      utilLabel: 'NK',
      totalLabel: 'Gesamt',
      savedOn: 'Gespeichert am',
      clickDetails: 'Klicken für Details',
      renameBtn: 'Umbenennen',
      deleteBtn: 'Löschen',
      roommateDetailsTitle: 'Mietdetails pro Mitbewohner',
      renamePrompt: 'Berechnung umbenennen:',
      emptyTitleErr: 'Der Titel darf nicht leer sein.',
      renameSuccess: 'Berechnung erfolgreich umbenannt.',
      renameErr: 'Umbenennen fehlgeschlagen.',
      copySuffix: '(Kopie)',
      dupSuccess: 'Berechnung erfolgreich dupliziert.',
      dupErr: 'Duplizieren fehlgeschlagen.',
      deleteConfirm: 'Möchtest du „{title}“ wirklich löschen?',
      deleteSuccess: 'Berechnung erfolgreich gelöscht.',
      deleteErr: 'Löschen fehlgeschlagen.',
    },
    history: {
      metaTitle: 'Verlauf & Analysen | RentDivider',
      metaDesc: 'Sieh dir den monatlichen Verlauf, Analysen und Trends deiner gespeicherten Mietaufteilungen an.',
      eyebrow: 'Verlauf & Trends',
      h1: 'Monatlicher Verlauf',
      subtitle: 'Historischer Überblick über deine Wohnungen und monatlichen Aufteilungen.',
      backToDashboard: 'Zurück zum Dashboard',
      loadingData: 'Verlaufsdaten werden geladen...',
      thisMonth: 'Dieser Monat',
      lastMonth: 'Letzter Monat',
      totalMonthlyRent: 'Monatliche Gesamtmiete',
      sumRent: 'Summe aller Mietverträge',
      totalUtilities: 'Gesamte Nebenkosten',
      sumUtil: 'Summe aller Nebenkosten',
      timelineTitle: 'Zeitliche Gruppierung',
      emptyTitle: 'Kein Verlauf verfügbar',
      emptyBody: 'Speichere zuerst Berechnungen, um monatliche Auswertungen zu sehen.',
      goToCalc: 'Zum Mietrechner',
      calcSingular: 'Berechnung',
      calcPlural: 'Berechnungen',
      rentWord: 'Miete',
      utilWord: 'Nebenkosten',
      totalWord: 'Gesamt',
      savedLabel: 'Gespeichert',
      detailsLabel: 'Details',
      roommatesSuffix: 'Mitbewohner',
      splitSuffix: 'Aufteilung',
      noRoommateDetails: 'Keine Mitbewohner-Details verfügbar.',
    },
    profile: {
      metaTitle: 'Profileinstellungen | RentDivider',
      metaDesc: 'Verwalte deine Profileinstellungen, deinen Benutzernamen oder dein Passwort.',
      eyebrow: 'Einstellungen',
      h1: 'Profileinstellungen',
      subtitle: 'Verwalte deine persönlichen Daten und Sicherheit.',
      toDashboard: 'Zum Dashboard',
      personalInfoTitle: 'Persönliche Informationen',
      emailLabel: 'E-Mail-Adresse',
      fullNameLabel: 'Vollständiger Name',
      fullNamePlaceholder: 'Dein vollständiger Name',
      usernameLabel: 'Benutzername',
      usernamePlaceholder: 'benutzername',
      saveChangesBtn: 'Änderungen speichern',
      savingBtn: 'Speichern...',
      securityTitle: 'Sicherheit',
      newPasswordLabel: 'Neues Passwort',
      confirmPasswordLabel: 'Passwort bestätigen',
      updatePasswordBtn: 'Passwort aktualisieren',
      updatingBtn: 'Aktualisieren...',
      dangerZoneTitle: 'Gefahrenzone',
      dangerZoneBody: 'Das Löschen deines Kontos entfernt dauerhaft alle gespeicherten Mietaufteilungen und Profildaten. Dies kann nicht rückgängig gemacht werden.',
      deleteAccountBtn: 'Konto & Berechnungen löschen',
      resetAccepted: 'Link zum Zurücksetzen akzeptiert. Gib unten dein neues Passwort ein.',
      profileUpdated: 'Profildaten erfolgreich aktualisiert.',
      profileUpdateErr: 'Aktualisierung des Profils fehlgeschlagen.',
      passwordsMismatch: 'Passwörter stimmen nicht überein.',
      passwordUpdated: 'Passwort erfolgreich aktualisiert.',
      passwordUpdateErr: 'Aktualisierung des Passworts fehlgeschlagen.',
      deleteWarn1: 'WARNUNG: Beim Löschen deines Kontos werden alle Berechnungen und Profildaten dauerhaft entfernt. Fortfahren?',
      deleteWarn2: 'Endgültige Bestätigung: Klicke auf OK, um deine Daten vollständig zu löschen.',
      accountDeleted: 'Deine Berechnungen und Profildaten wurden vollständig gelöscht. Du wirst jetzt abgemeldet.',
      accountDeleteErr: 'Löschen der Kontodaten fehlgeschlagen.',
    },
  },

  hi: {
    dashboard: {
      metaTitle: 'डैशबोर्ड — सहेजी गई गणनाएं | RentDivider',
      metaDesc: 'अपनी सहेजी गई किराया गणनाओं को प्रबंधित करें, खोजें, नाम बदलें या हटाएं।',
      eyebrow: 'उपयोगकर्ता क्षेत्र',
      h1: 'गणना डैशबोर्ड',
      subtitle: 'अपनी सभी सहेजी गई किराया विभाजन गणनाएं देखें और प्रबंधित करें।',
      loading: 'लोड हो रहा है...',
      newCalc: 'नई गणना',
      monthlyAnalytics: 'मासिक विश्लेषण',
      accountSettings: 'खाता सेटिंग्स',
      searchPlaceholder: 'गणनाएं खोजें...',
      sortLabel: 'क्रम:',
      newest: 'नवीनतम पहले',
      oldest: 'सबसे पुरानी पहले',
      loadingCalcs: 'गणनाएं लोड हो रही हैं...',
      emptyTitle: 'अभी कोई गणना सहेजी नहीं गई है',
      emptyBody: 'होम पेज पर किराया विभाजन करें और ट्रैक करने के लिए "सहेजें" पर क्लिक करें।',
      goToCalc: 'कैलकुलेटर पर जाएं',
      fetchError: 'गणनाएं लोड करने में विफल।',
      noRoommateDetails: 'रूममेट विवरण उपलब्ध नहीं है।',
      methodEqual: 'बराबर',
      methodSize: 'आकार',
      methodWeighted: 'भारित',
      rentLabel: 'किराया',
      utilLabel: 'खर्च',
      totalLabel: 'कुल',
      savedOn: 'सहेजा गया:',
      clickDetails: 'विवरण देखने के लिए क्लिक करें',
      renameBtn: 'नाम बदलें',
      deleteBtn: 'हटाएं',
      roommateDetailsTitle: 'रूममेट किराया विवरण',
      renamePrompt: 'गणना का नाम बदलें:',
      emptyTitleErr: 'गणना का शीर्षक खाली नहीं हो सकता।',
      renameSuccess: 'गणना का नाम सफलतापूर्वक बदला गया।',
      renameErr: 'नाम बदलने में विफल।',
      copySuffix: '(प्रति)',
      dupSuccess: 'गणना सफलतापूर्वक डुप्लिकेट की गई।',
      dupErr: 'डुप्लिकेट करने में विफल।',
      deleteConfirm: 'क्या आप वाकई "{title}" को हटाना चाहते हैं?',
      deleteSuccess: 'गणना सफलतापूर्वक हटाई गई।',
      deleteErr: 'हटाने में विफल।',
    },
    history: {
      metaTitle: 'इतिहास और विश्लेषण | RentDivider',
      metaDesc: 'अपने सहेजे गए रूममेट किराया विभाजन का मासिक इतिहास और विश्लेषण देखें।',
      eyebrow: 'इतिहास और रुझान',
      h1: 'मासिक इतिहास',
      subtitle: 'आपके फ्लैट और मासिक विभाजनों का ऐतिहासिक विवरण।',
      backToDashboard: 'डैशबोर्ड पर लौटें',
      loadingData: 'इतिहास लोड हो रहा है...',
      thisMonth: 'इस महीने',
      lastMonth: 'पिछले महीने',
      totalMonthlyRent: 'कुल मासिक किराया',
      sumRent: 'सभी किराया अनुबंधों का योग',
      totalUtilities: 'कुल साझा खर्चे',
      sumUtil: 'सभी उपयोगिता खर्चों का योग',
      timelineTitle: 'मासिक समूह',
      emptyTitle: 'कोई इतिहास उपलब्ध नहीं है',
      emptyBody: 'मासिक विश्लेषण देखने के लिए पहले गणनाएं सहेजें।',
      goToCalc: 'कैलकुलेटर पर जाएं',
      calcSingular: 'गणना',
      calcPlural: 'गणनाएं',
      rentWord: 'किराया',
      utilWord: 'खर्चे',
      totalWord: 'कुल',
      savedLabel: 'सहेजा गया',
      detailsLabel: 'विवरण',
      roommatesSuffix: 'रूममेट्स',
      splitSuffix: 'विभाजन',
      noRoommateDetails: 'रूममेट विवरण उपलब्ध नहीं है।',
    },
    profile: {
      metaTitle: 'प्रोफ़ाइल सेटिंग्स | RentDivider',
      metaDesc: 'अपनी प्रोफ़ाइल सेटिंग्स, उपयोगकर्ता नाम या पासवर्ड अपडेट करें।',
      eyebrow: 'सेटिंग्स',
      h1: 'प्रोफ़ाइल सेटिंग्स',
      subtitle: 'अपनी व्यक्तिगत जानकारी और सुरक्षा प्रबंधित करें।',
      toDashboard: 'डैशबोर्ड पर जाएं',
      personalInfoTitle: 'व्यक्तिगत जानकारी',
      emailLabel: 'ईमेल पता',
      fullNameLabel: 'पूरा नाम',
      fullNamePlaceholder: 'आपका पूरा नाम',
      usernameLabel: 'यूज़रनेम',
      usernamePlaceholder: 'username',
      saveChangesBtn: 'परिवर्तन सहेजें',
      savingBtn: 'सहेजा जा रहा है...',
      securityTitle: 'सुरक्षा',
      newPasswordLabel: 'नया पासवर्ड',
      confirmPasswordLabel: 'पासवर्ड की पुष्टि करें',
      updatePasswordBtn: 'पासवर्ड अपडेट करें',
      updatingBtn: 'अपडेट हो रहा है...',
      dangerZoneTitle: 'खतरनाक क्षेत्र',
      dangerZoneBody: 'अपना खाता हटाने से आपकी सभी सहेजी गई गणनाएं और प्रोफ़ाइल डेटा स्थायी रूप से हट जाएगा। इसे वापस नहीं लाया जा सकता।',
      deleteAccountBtn: 'खाता और गणनाएं हटाएं',
      resetAccepted: 'पासवर्ड रीसेट लिंक स्वीकार किया गया। कृपया नीचे नया पासवर्ड दर्ज करें।',
      profileUpdated: 'प्रोफ़ाइल विवरण सफलतापूर्वक अपडेट किया गया।',
      profileUpdateErr: 'प्रोफ़ाइल सेटिंग्स अपडेट करने में विफल।',
      passwordsMismatch: 'पासवर्ड मेल नहीं खाते।',
      passwordUpdated: 'पासवर्ड सफलतापूर्वक अपडेट किया गया।',
      passwordUpdateErr: 'पासवर्ड अपडेट करने में विफल।',
      deleteWarn1: 'चेतावनी: खाता हटाने से आपकी सभी गणनाएं और प्रोफ़ाइल डेटा स्थायी रूप से हट जाएगा। क्या आप आगे बढ़ना चाहते हैं?',
      deleteWarn2: 'अंतिम पुष्टि: अपना डेटा पूरी तरह हटाने के लिए OK पर क्लिक करें।',
      accountDeleted: 'आपकी गणनाएं और प्रोफ़ाइल डेटा पूरी तरह हटा दिया गया है। अब आपको लॉग आउट किया जा रहा है।',
      accountDeleteErr: 'खाता डेटा हटाने में विफल।',
    },
  },
};

export function getAccountI18n(lang: string = 'en'): AccountI18n {
  return ACCOUNT_I18N[(lang as Language)] || ACCOUNT_I18N.en;
}
