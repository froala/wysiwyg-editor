declare module "froala-editor" {
  export default class FroalaEditor {
    constructor(element: any, options: Partial<FroalaOptions>, fun?: (this: FroalaEditor) => any);
    $oel: any;
    $el: any;
    $tb: any;
    $box: any;
    $wp: any;
    $doc: any;
    $sc: any;
    $second_tb: any;
    $tooltip: any;
    el: any;
    static ID: number;
    static XS: number;
    static SM: number;
    static MD: number;
    static LG: number;
    static MARKERS: string; 
    static ENTER_BR: ENTER_BR;
    static ENTER_P: ENTER_P;
    static ENTER_DIV: ENTER_DIV;
    static KEYCODE: keycodeParameters;
    static COMMANDS: Partial<commandsInterface>;
    destroy(): object;
    opts: FroalaOptions;
    align: Align;
    button: Button;
    charCounter: CharCounter;
    wordCounter: WordCounter;
    clean: Clean;
    codeView: CodeView;
    colors: Colors;
    commands: Commands;
    core: Core;
    cursor: Cursor;
    edit: Edit;
    editInPopup: EditInPopup;
    embedly: Embedly;
    emoticons: Emoticons;
    events: Events;
    file: File;
    findReplace: FindReplace;
    fontFamily: FontFamily;
    fontSize: FontSize;
    format: Format;
    forms: Forms;
    fullscreen: Fullscreen;
    helpers: Helpers;
    html: HTML;
    image: Image;
    imageFilerobot: ImageFilerobot;
    inlineClass: InlineClass;
    inlineStyle: InlineStyle;
    keys: Keys;
    language: Language;
    lineHeight: LineHeight;
    link: Link;
    lists: Lists;
    markers: Markers;
    markdown: Markdown;
    modals: Modals;
    node: Node;
    paintFormat: PaintFormat;
    paragraphFormat: ParagraphFormat;
    paragraphStyle: ParagraphStyle;
    placeholder: Placeholder;
    popups: Popups;
    position: Position;
    quote: Apply<string>;
    save: Save;
    selection: FroalaSelection;
    size: Size;
    snapshot: Snapshot;
    spellChecker: SpellChecker;
    table: Table;
    toolbar: Toolbar;
    tooltip: Tooltip;
    undo: Undo;
    video: Video;
    filesManager: FilesManager;
    imageManager: ImageManager;
    trim_video: Trim_video;
    track_changes: Track_Changes;
    special_characters: Special_characters;
    word_paste: Word_paste;
    exportToWord: ExportToWord;
    importfromWord: ImportfromWord;
    pageBreak: Page_Break;
    linkToAnchor: linkToAnchor;
    refresh: Refresh;
    shortcuts: Shortcuts;
    codeSnippet: CodeSnippet;
    aiAssist: AiAssist;
    accessibilityChecker: AccessibilityChecker;
    aiImproveWriting: AiImproveWriting;
    aiChatAssistant?: AiChatAssistant;
    collaborative: Collaborative;
    dockPanel: DockPanel;
    static DefineIcon: (name: string, parameters: Partial<DefineIconParameters>) => object;
    static RegisterCommand: (name: string, parameters: Partial<RegisterCommandParameters>) => void;
    static RegisterShortcut: (keyCode: number,
      command: string,
      commandValue: any,
      shortcutLetter?: string,
      shiftKeyRequired?: boolean,
      optionKeyRequired?: boolean
    ) => void;
    static RegisterTemplate: (name: string, template: string) => void;
    /** Registers an accessibility rule for every editor on the page. An existing id is replaced, which is how a built-in rule is replaced. Throws when the rule is not complete. */
    static RegisterA11yRule: (rule: A11yRule) => A11yRule;
    /** Removes a globally registered accessibility rule. Returns whether one was removed. */
    static UnregisterA11yRule: (id: string) => boolean;
    /** Every globally registered accessibility rule. */
    static A11yRules: () => A11yRule[];
    /** Whether an alt text is a file name or a camera default rather than a description. */
    static A11yAltLooksLikeFilename: (text: any) => boolean;
    /** Conformance levels, lowest to highest. */
    static A11Y_LEVELS: A11yLevel[];
    /** Rule ids that resolve onto the rule that covers them (for example D5A to D5). */
    static A11Y_RULE_ALIASES: GenericObject<string>;
    /** The patterns that make alt text read like a file name, used by rule I3 and its repair. */
    static A11Y_ALT_PATTERNS: RegExp[];
    static RegisterQuickInsertButton: (name: string, parameters: object) => void;
    static DefineIconTemplate: (name: string, template: string) => void;
    static ICON_DEFAULT_TEMPLATE: string;
    static ICON_TEMPLATES: Partial<iconTemplates>;
    static DEFAULTS: Partial<FroalaOptions> | { [key: string]: any };
    static PLUGINS: (GenericObject<(editor: FroalaEditor) => CustomPlugin>) | any;
    static MODULES: any | { [key: string]: any | { [key: string]: any } };
    static BLOCK_TAGS: string[];
    static END_MARKER: string;
    static FILEICONS: Partial<fileIcons>;
    static HAIR_SPACE: string;
    static HTML5Map: {B: string, I: string, STRIKE: string};
    static CORE_ALLOWED_ATTRS: string[];
    static PLUGIN_ATTRIBUTES: {[plugin: string]: string[]};
    static ICONS: Partial<icons>;
    static INSTANCES: FroalaEditor[];
    static INVISIBLE_SPACE: string;
    static LANGUAGE: Languages;
    static EXTERNAL_COMMANDS: any;
    static MAIL_REGEX: RegExp;
    static NO_DELETE_TAGS: string[];
    static OPTS_MAPPING: object;
    static POPUP_TEMPLATES: { [key: string]: any};
    static POWERED_BY: string;
    /**
     * Highlight name the editor's own popup selection highlight is registered under
     * (see FroalaSelection.addHighlight). Read this rather than hardcoding the string.
     */
    static SELECTION_HIGHLIGHT: string;
    static SHARED: object;
    static SHORTCUTS_MAP: object;
    static SIMPLE_ENTER_TAGS: string[];
    static START_MARKER: string;
    static SVG: Partial<svg>;
    static UNICODE_NBSP: string;
    static VOID_ELEMENTS: string[];
    static TOOLBAR_BUTTONS: Partial<ToolbarButtons>;
    static TOOLBAR_BUTTONS_MD: any;
    static TOOLBAR_BUTTONS_SM: Partial<ToolbarButtons>;
    static TOOLBAR_BUTTONS_XS: Partial<ToolbarButtons>;
    static TOOLBAR_VISIBLE_BUTTONS: number;
    static VERSION: string;
    static IMAGE_ALLOW_REGEX: RegExp;
    static VIDEO_EMBED_REGEX: RegExp;
    static IMAGE_EMBED_REGEX: RegExp;
    static IMAGE_TYPE: string;
    static VIDEO_PROVIDERS: object[];
    static URLRegEx: string;
    static LinkRegEx: string;
    static QUICK_INSERT_BUTTONS: object;
    LinkProtocols: string[];
    LinkRegEx: string;
    LinkRegExAuth: string;
    LinkRegExCommon: string;
    LinkRegExEnd: string;
    LinkRegExHTTP: string;
    LinkRegExTLD: string;
    LinkRegExTLDs: string;
    LinkRegExWWW: string;
    icon: Icon;
    accessibility: Accessibility;
    [key: string]: any;
    static [key: string]: any;
  }

  export type GenericObject<T = any> = { [key: string]: T };

  export interface DefineIconParameters {
      /**
       * Template to be used to resolve the icon. Default is font_awesome.
       * The values passed from DefineIconParameters will be injected into this templates html via parameter expansion.
       */
      template: string;

      /**
       * Default parameters available. Refer to ICON_TEMPLATES for more info.
       */
      NAME: string;
      SRC: string;
      ALT: string;
      FA5NAME: string;
      SVG_KEY: string;
      [key: string]: any;
  }

  export interface RegisterCommandParameters {
      type: string;
      // Button title.
      title: string;

      // Specify the icon for the button.
      // If this option is not specified, the button name will be used.
      icon: string;

      // Save the button action into undo stack.
      undo: boolean;

      // Focus inside the editor before the callback.
      focus: boolean;

      // Show the button on mobile or not.
      showOnMobile: boolean;

      // Refresh the buttons state after the callback.
      refreshAfterCallback: boolean;

      // Called when the button is hit.
      // The current context is the editor instance.
      callback: (this: FroalaEditor, buttonName: string, val?: any, params?: any) => void;

      // Called when the button state might have changed.
      refresh: (this: FroalaEditor, button: any) => void;
      refreshOnShow: (this: FroalaEditor, $btn: any, $dropdown: any) => void;
      plugin: string;
      popup: boolean;
      popups: any;
      customPlugin: any;
      toggle: boolean;
      [key: string]: any;
  }

  export interface iconTemplates {
      font_awesome: string,
      font_awesome_5: string,
      font_awesome_5r: string,
      font_awesome_5l: string,
      font_awesome_5b: string,
      text: string,
      image: string,
      svg: string,
      empty: string,
      [key: string]: string
  }

  export interface fileIcons{
      docIcon: {
        extension: string,
        path: string
      },
      gifIcon: {
        extension: string,
        path: string
      },
      jpegIcon: {
        extension: string,
        path: string
      },
      logIcon: {
        extension: string,
        path: string
      },
      movIcon: {
        extension: string,
        path: string
      },
      ogvIcon: {
        extension: string,
        path: string
      },
      pngIcon: {
        extension: string,
        path: string
      },
      txtIcon: {
        extension: string,
        path: string
      },
      webmIcon: {
        extension: string,
        path: string
      },
      webpIcon: {
        extension: string,
        path: string
      },
      wmvIcon: {
        extension: string,
        path: string
      },
      xlsIcon: {
        extension: string,
        path: string
      },
    
      xlsxIcon: {
        extension: string,
        path: string
      },
      zipIcon: {
        extension: string,
        path: string
      },
      docxIcon: {
        extension: string,
        path: string
      },
      jpgIcon: {
        extension: string,
        path: string
      },
      mp3Icon: {
        extension: string,
        path: string
      },
      mp4Icon: {
        extension: string,
        path: string
      },
      oggIcon: {
        extension: string,
        path: string
      },
      pdfIcon: {
        extension: string,
        path: string
      },
      defaultIcon: {
        extension: string,
        path: string
      },
      [key: string]: { extension?: string, path?: string | RegExp }
  }

  export interface icons{
      bold: {
        NAME: string,
        SVG_KEY: string
      },
      italic: {
        NAME: string,
        SVG_KEY: string
      },
      underline: {
        NAME: string,
        SVG_KEY: string
      },
      strikeThrough: {
        NAME: string,
        SVG_KEY: string
      },
      subscript: {
        NAME: string,
        SVG_KEY: string
      },
      superscript: {
        NAME: string,
        SVG_KEY: string
      },
      cancel: {
        NAME: string,
        SVG_KEY: string
      },
      color: {
        NAME: string,
        SVG_KEY: string
      },
      outdent: {
        NAME: string,
        SVG_KEY: string
      },
      indent: {
        NAME: string,
        SVG_KEY: string
      },
      undo: {
        NAME: string,
        FA5NAME: string,
        SVG_KEY: string
      },
      redo: {
        NAME: string,
        FA5NAME: string,
        SVG_KEY: string
      },
    
      insert: {
        NAME: string,
        SVG_KEY: string
      },
      insertAll: {
        NAME: string,
        SVG_KEY: string
      },
      insertHR: {
        NAME: string,
        SVG_KEY: string
      },
      clearFormatting: {
        NAME: string,
        SVG_KEY: string
      },
      selectAll: {
        NAME: string,
        SVG_KEY: string
      },
      minimize: {
        NAME: string,
        SVG_KEY: string
      },
      moreText: {
        NAME: string,
        SVG_KEY: string
      },
      moreParagraph: {
        NAME: string,
        SVG_KEY: string
      },
      moreRich: {
        NAME: string,
        SVG_KEY: string
      },
      moreMisc: {
        NAME: string,
        SVG_KEY: string
      },
      [key: string]: {  
          NAME: string,
          SVG_KEY: string,
          FA5NAME?: string
      }
  }

  export interface Languages {
    ar: languageParameters;
    bs: languageParameters;
    cs: languageParameters;
    da: languageParameters;
    de: languageParameters;
    el: languageParameters;
    en_ca: languageParameters;
    en_gb: languageParameters;
    es: languageParameters;
    et: languageParameters;
    fa: languageParameters;
    fi: languageParameters;
    fr: languageParameters;
    he: languageParameters;
    hr: languageParameters;
    hu: languageParameters;
    id: languageParameters;
    it: languageParameters;
    ja: languageParameters;
    ko: languageParameters;
    ku: languageParameters;
    me: languageParameters;
    nb: languageParameters;
    nl: languageParameters;
    pl: languageParameters;
    pt_br: languageParameters;
    pt_pt: languageParameters;
    ro: languageParameters;
    ru: languageParameters;
    sk: languageParameters;
    sl: languageParameters;
    sr: languageParameters;
    sv: languageParameters;
    th: languageParameters;
    tr: languageParameters;
    uk: languageParameters;
    vi: languageParameters;
    zh_cn: languageParameters;
    zh_tw: languageParameters;
    [key: string]: any;
  }

  export interface languageParameters {
    translation: {
      'Type something': string,

      // Basic formatting
      'Bold': string,
      'Italic': string,
      'Underline': string,
      'Strikethrough': string,

      // Main buttons
      'Insert': string,
      'Delete': string,
      'Cancel': string,
      'OK': string,
      'Back': string,
      'Remove': string,
      'More': string,
      'Update': string,
      'Style': string,

      // Font
      'Font Family': string,
      'Font Size': string,

      // Colors
      'Colors': string,
      'Background': string,
      'Text': string,
      'HEX Color': string,

      // Paragraphs
      'Paragraph Format': string,
      'Normal': string,
      'Code': string,
      'Heading 1': string,
      'Heading 2': string,
      'Heading 3': string,
      'Heading 4': string,

      // Style
      'Paragraph Style': string,
      'Inline Style': string,

      // Alignment
      'Align': string,
      'Align Left': string,
      'Align Center': string,
      'Align Right': string,
      'Align Justify': string,
      'None': string,

      // Lists
      'Ordered List': string,
      'Unordered List': string,

      // Indent
      'Decrease Indent': string,
      'Increase Indent': string,

      // Links
      'Insert Link': string,
      'Open in new tab': string,
      'Open Link': string,
      'Edit Link': string,
      'Unlink': string,
      'Choose Link': string,

      // Images
      'Insert Image': string,
      'Upload Image': string,
      'By URL': string,
      'Browse': string,
      'Drop image': string,
      'or click': string,
      'Manage Images': string,
      'Loading': string,
      'Deleting': string,
      'Tags': string,
      'Are you sure? Image will be deleted.': string,
      'Replace': string,
      'Uploading': string,
      'Loading image': string,
      'Display': string,
      'Inline': string,
      'Break Text': string,
      'Alternative Text': string,
      'Change Size': string,
      'Width': string,
      'Height': string,
      'Something went wrong. Please try again.': string,
      'Image Caption': string,
      'Advanced Edit': string,
      'Advanced Edit (File-Robot)': string,

      // Video
      'Insert Video': string,
      'Embedded Code': string,
      'Paste in a video URL': string,
      'Drop video': string,
      'Your browser does not support HTML5 video.': string,
      'Upload Video': string,

      // Tables
      'Insert Table': string,
      'Table Header': string,
      'Remove Table': string,
      'Table Style': string,
      'Horizontal Align': string,
      'Row': string,
      'Insert row above': string,
      'Insert row below': string,
      'Delete row': string,
      'Column': string,
      'Insert column before': string,
      'Insert column after': string,
      'Delete column': string,
      'Cell': string,
      'Merge cells': string,
      'Horizontal split': string,
      'Vertical split': string,
      'Cell Background': string,
      'Vertical Align': string,
      'Top': string,
      'Middle': string,
      'Bottom': string,
      'Align Top': string,
      'Align Middle': string,
      'Align Bottom': string,
      'Cell Style': string,

      // Files
      'Upload File': string,
      'Drop file': string,

      // Emoticons
      'Emoticons': string,
      'Grinning face': string,
      'Grinning face with smiling eyes': string,
      'Face with tears of joy': string,
      'Smiling face with open mouth': string,
      'Smiling face with open mouth and smiling eyes': string,
      'Smiling face with open mouth and cold sweat': string,
      'Smiling face with open mouth and tightly-closed eyes': string,
      'Smiling face with halo': string,
      'Smiling face with horns': string,
      'Winking face': string,
      'Smiling face with smiling eyes': string,
      'Face savoring delicious food': string,
      'Relieved face': string,
      'Smiling face with heart-shaped eyes': string,
      'Smiling face with sunglasses': string,
      'Smirking face': string,
      'Neutral face': string,
      'Expressionless face': string,
      'Unamused face': string,
      'Face with cold sweat': string,
      'Pensive face': string,
      'Confused face': string,
      'Confounded face': string,
      'Kissing face': string,
      'Face throwing a kiss': string,
      'Kissing face with smiling eyes': string,
      'Kissing face with closed eyes': string,
      'Face with stuck out tongue': string,
      'Face with stuck out tongue and winking eye': string,
      'Face with stuck out tongue and tightly-closed eyes': string,
      'Disappointed face': string,
      'Worried face': string,
      'Angry face': string,
      'Pouting face': string,
      'Crying face': string,
      'Persevering face': string,
      'Face with look of triumph': string,
      'Disappointed but relieved face': string,
      'Frowning face with open mouth': string,
      'Anguished face': string,
      'Fearful face': string,
      'Weary face': string,
      'Sleepy face': string,
      'Tired face': string,
      'Grimacing face': string,
      'Loudly crying face': string,
      'Face with open mouth': string,
      'Hushed face': string,
      'Face with open mouth and cold sweat': string,
      'Face screaming in fear': string,
      'Astonished face': string,
      'Flushed face': string,
      'Sleeping face': string,
      'Dizzy face': string,
      'Face without mouth': string,
      'Face with medical mask': string,

      // Line breaker
      'Break': string,

      // Math
      'Subscript': string,
      'Superscript': string,

      // Full screen
      'Fullscreen': string,

      // Horizontal line
      'Insert Horizontal Line': string,

      // Clear formatting
      'Clear Formatting': string,

      // Save
      'Save': string,

      // Undo, redo
      'Undo': string,
      'Redo': string,

      // Select all
      'Select All': string,

      // Code view
      'Code View': string,

      // Quote
      'Quote': string,
      'Increase': string,
      'Decrease': string,

      // Quick Insert
      'Quick Insert': string,

      // Spcial Characters
      'Special Characters': string,
      'Latin': string,
      'Greek': string,
      'Cyrillic': string,
      'Punctuation': string,
      'Currency': string,
      'Arrows': string,
      'Math': string,
      'Misc': string,

      // Print.
      'Print': string,

      // Spell Checker.
      'Spell Checker': string,

      // Help
      'Help': string,
      'Shortcuts': string,
      'Inline Editor': string,
      'Show the editor': string,
      'Common actions': string,
      'Copy': string,
      'Cut': string,
      'Paste': string,
      'Basic Formatting': string,
      'Increase quote level': string,
      'Decrease quote level': string,
      'Image / Video': string,
      'Resize larger': string,
      'Resize smaller': string,
      'Table': string,
      'Select table cell': string,
      'Extend selection one cell': string,
      'Extend selection one row': string,
      'Navigation': string,
      'Focus popup / toolbar': string,
      'Return focus to previous position': string,

      // Embed.ly
      'Embed URL': string,
      'Paste in a URL to embed': string,

      // Word Paste.
      'The pasted content is coming from a Microsoft Word document. Do you want to keep the format or clean it up?': string,
      'Keep': string,
      'Clean': string,
      'Word Paste Detected': string,

      // Character Counter
      'Characters': string,
    
      // More Buttons
      'More Text': string,
      'More Paragraph': string,
      'More Rich': string,
      'More Misc': string,

      'Rounded': string,
      'Bordered': string,
      'Shadow': string,
      'Download PDF': string,
      'Text Color': string,
      'Background Color': string,
      'Inline Class': string,
      'Highlighted': string,
      'Transparent': string,
      'Big Red': string,
      'Small Blue': string,
      'Default': string,
      'Lower Alpha': string,
      'Lower Greek': string,
      'Lower Roman': string,
      'Upper Alpha': string,
      'Upper Roman': string,
      'Circle': string,
      'Disc': string,
      'Square': string,
      'Gray': string,
      'Spaced': string,
      'Uppercase': string,
      'Line Height': string,
      'Single': string,
      'Double': string,
      [key: string]: string,
      },
      direction: string;
      [key: string]: any
  }

  export interface keycodeParameters {
      BACKSPACE: number,
      TAB: number,
      ENTER: number,
      SHIFT: number,
      CTRL: number,
      ALT: number,
      ESC: number,
      SPACE: number,
      ARROW_LEFT: number,
      ARROW_UP: number,
      ARROW_RIGHT: number,
      ARROW_DOWN: number,
      DELETE: number,
      ZERO: number,
      ONE: number,
      TWO: number,
      THREE: number,
      FOUR: number,
      FIVE: number,
      SIX: number,
      SEVEN: number,
      EIGHT: number,
      NINE: number,
      FF_SEMICOLON: number, 
      FF_EQUALS: number, 
      QUESTION_MARK: number, 
      A: number,
      B: number,
      C: number,
      D: number,
      E: number,
      F: number,
      G: number,
      H: number,
      I: number,
      J: number,
      K: number,
      L: number,
      M: number,
      N: number,
      O: number,
      P: number,
      Q: number,
      R: number,
      S: number,
      T: number,
      U: number,
      V: number,
      W: number,
      X: number,
      Y: number,
      Z: number,
      META: number,
      NUM_ZERO: number,
      NUM_ONE: number,
      NUM_TWO: number,
      NUM_THREE: number,
      NUM_FOUR: number,
      NUM_FIVE: number,
      NUM_SIX: number,
      NUM_SEVEN: number,
      NUM_EIGHT: number,
      NUM_NINE: number,
      NUM_MULTIPLY: number,
      NUM_PLUS: number,
      NUM_MINUS: number,
      NUM_PERIOD: number,
      NUM_DIVISION: number,
      F1: number,
      F2: number,
      F3: number,
      F4: number,
      F5: number,
      F6: number,
      F7: number,
      F8: number,
      F9: number,
      F10: number,
      F11: number,
      F12: number,
      FF_HYPHEN: number, 
      SEMICOLON: number, 
      DASH: number, 
      EQUALS: number, 
      COMMA: number, 
      HYPHEN: number, 
      PERIOD: number, 
      SLASH: number, 
      APOSTROPHE: number, 
      TILDE: number, 
      SINGLE_QUOTE: number, 
      OPEN_SQUARE_BRACKET: number, 
      BACKSLASH: number, 
      CLOSE_SQUARE_BRACKET: number, 
      IME: number    
  }

  export interface svg {
      add: string,
      advancedImageEditor: string,
      alignCenter: string,
      alignJustify: string,
      alignLeft: string,
      alignRight: string,
      anchors: string,
      autoplay: string,
      back: string,
      backgroundColor: string,
      blockquote: string,
      bold: string,
      cancel: string,
      cellBackground: string,
      cellBorderColor: string,
      cellOptions: string,
      cellStyle: string,
      clearFormatting: string,
      close: string,
      codeView: string,
      cogs: string,
      columns: string,
      edit: string,
      exitFullscreen: string,
      fileInsert: string,
      fileManager: string,
      markdown: string,
      fontAwesome: string,
      fontFamily: string,
      fontSize: string,
      fullscreen: string,
      help: string,
      horizontalLine: string,
      imageAltText: string,
      imageCaption: string,
      imageClass: string,
      imageDisplay: string,
      imageManager: string,
      imageSize: string,
      indent: string,
      inlineClass: string,
      inlineStyle: string,
      insert: string,
      insertEmbed: string,
      insertFile: string,
      insertImage: string
      insertLink: string,
      insertMore: string,
      insertTable: string,
      insertVideo: string,
      upload: string,
      uploadFiles: string,
      italic: string,
      search: string,
      lineHeight: string,
      linkStyles: string,
      mention: string,
      minimize: string,
      more: string,
      openLink: string,
      orderedList: string,
      outdent: string,
      pageBreaker: string,
      paragraphFormat: string,
      paragraphMore: string,
      paragraphStyle: string,
      pdfExport: string,
      print: string,
      redo: string,
      removeTable: string,
      insertAll: string,
      remove: string,
      replaceImage: string,
      row: string,
      selectAll: string,
      smile: string,
      spellcheck: string,
      star: string,
      strikeThrough: string,
      subscript: string,
      superscript: string,
      symbols: string,
      tags: string,
      tableHeader: string,
      tableFooter: string,
      tableStyle: string,
      textColor: string,
      textMore: string,
      underline: string,
      undo: string,
      unlink: string,
      unorderedList: string,
      verticalAlignBottom: string,
      verticalAlignMiddle: string,
      verticalAlignTop: string,
      trackChanges: string,
      showTrackChanges: string,
      acceptAllChanges: string,
      rejectAllChanges: string,
      acceptSingleChange: string,
      rejectSingleChange: string,
      bookmark: string,
      anchor: string,
      [key: string]: string
  }
  

  export interface commandsInterface
  {
      align:Align;
      bold: {
      title: string,
      toggle: boolean,
      refresh($btn: any): void
      },
      italic: {
      title: string,
      toggle: boolean,
      refresh($btn: any): void
      },
      underline: {
      title: string,
      toggle: boolean,
      refresh($btn: any): void
      },
      strikeThrough: {
      title: string,
      toggle: boolean,
      refresh($btn: any): void
      },
      subscript: {
      title: string,
      toggle: boolean,
      refresh($btn: any): void
      },
      superscript: {
      title: string,
      toggle: boolean,
      refresh($btn: any): void
      },
      outdent: {
      title: string
      },
      indent: {
      title: string
      },
      undo: {
      title: string,
      undo: boolean,
      forcedRefresh: boolean,
      disabled: boolean
      },
      redo: {
      title: string,
      undo: boolean,
      forcedRefresh: boolean,
      disabled: boolean
      },
      insertHR: {
      title: string
      },
      clearFormatting: {
      title: string
      },
      selectAll: {
      title: string,
      undo: boolean
      },
      moreText: {
      title: string,
      undo: boolean
      },
      moreParagraph: {
      title: string,
      undo: boolean
      },
      moreRich: {
      title: string,
      undo: boolean
      },
      moreMisc: {
      title: string,
      undo: boolean
      }
  }


  export interface ToolbarButtons {
      'moreText': {
        'buttons': string[],
         [key: string]: any
      },
      'moreParagraph': {
        'buttons': string[],
        [key: string]: any
      },
      'moreRich': {
        'buttons': string[],
        'buttonsVisible': number,
        [key: string]: any
      },
      'moreMisc': {
        'buttons': string[],
        'align': string,
        'buttonsVisible': number,
        [key: string]: any
      },
      'trackChanges': {
        'buttons': string[],
        'buttonsVisible': number,
        [key: string]: any
      },
      [key: string]: {
        buttons: string[];
        align?: string;
        buttonsVisible?: number;
        [key: string]: any
      };
  }

  export interface CustomPlugin {
    [key: string]: any | { [key: string]: any; };
   
  } 
  
  export interface EmoticonSet {
    id: string;
    code: string;
    name: string;
    emoticons:{
      code: string;
      desc: string;
    }[];
  }

  export type DeleteMethod = 'POST' | 'DELETE';
  export type GetMethod = 'POST' | 'GET';

  export type ENTER_BR = number;
  export type ENTER_P = number;
  export type ENTER_DIV = number;

  export interface SpecialCharacterSet {
    title: string;
    char?: string;
    list: {
      char: string;
      desc: string;
    }[];
  }

  export type LineHeightObj = {
    label: string;
    value: number;
  }

  export interface FroalaOptions {
    // apiKey
    apiKey: string;

    // app
    app: string;

    //codoxOptions
    codoxOptions: object;

    //docId
    docId: string;

    //filesManagerAllowedTypes
    filesManagerAllowedTypes: string[];

    //filesManagerMaxSize
    filesManagerMaxSize: number;

    //filesManagerUploadParams
    filesManagerUploadParams: GenericObject;

    //filesManagerUploadToS3
    filesManagerUploadToS3: object;

    //filesManagerUploadURL
    filesManagerUploadURL: string;

    //editor
    editor: FroalaEditor;

    //username
    username: string;

    // Aviary Editor
    aviaryKey: boolean;
    aviaryOptions: { [key: string]: any };

    // Char Counter
    charCounterCount: boolean;
    charCounterMax: number;

    // Word Counter
    wordCounterCount: boolean;
    wordCounterMax: number;

    // Code Beautifier
    codeBeautifierOptions: Object;

    // Code View
    codeMirror: any;
    codeMirrorOptions: object; 
    codeViewKeepActiveButtons: string[];

    // Colors
    colorsBackground: string[];
    colorsButtons: string[];
    colorsHEXInput: boolean;
    colorsStep: number;
    colorsText: string[];

    // Draggable
    dragInline: boolean;

    // Events
    events: Partial<FroalaEvents>;

    // Embedly
    embedlyEditButtons: string[];
    embedlyInsertButtons: string[];
    embedlyKey: string;
    embedlyScriptPath: string;

    // Emoticons
    emoticonsButtons: string[];
    emoticonsSet: EmoticonSet[];
    emoticonsStep: number;
    emoticonsUseImage: boolean;

    // Entities
    entities: string;

    // File
    fileAllowedTypes: string[];
    fileInsertButtons: string[];
    fileMaxSize: number;
    fileUpload: boolean;
    fileUploadMethod: string; 
    fileUploadParam: string;
    fileUploadParams: object;
    fileUploadToS3: object;
    fileUploadURL: string;
    fileUseSelectedText: boolean;

    // Font Family
    fontFamily: GenericObject; 
    fontFamilyDefaultSelection: string;
    fontFamilySelection: boolean;

    // Font Size
    fontSize: string[];
    fontSizeDefaultSelection: string;
    fontSizeSelection: boolean;
    fontSizeUnit: string;
    fontSizeCustomMin: number;
    fontSizeCustomMax: number;

    // Form
    formEditButtons: string[];
    formMultipleStyles: boolean;
    formStyles: GenericObject; 
    formUpdateButtons: string[];

    // Licensing
    key: string;

    // General
    allowStylingOnNonEditable : boolean;
    /** The "Powered by Froala" watermark. It can only be turned off with a valid license key. */
    attribution: boolean;
    autoStart: boolean;
    autofocus: boolean;
    direction: string; 
    disableRightClick: boolean;
    documentReady: boolean;
    editInPopup: boolean;
    enableMatchCase: boolean;
    enableMatchWholeWord: boolean;
    update: void;
    editorClass: string;
    enter: ENTER_BR | ENTER_P | ENTER_DIV;
    fullPage: boolean;
    headless: boolean;
    height: number | string;
    heightMax: number | string;
    heightMin: number | string;
    htmlAllowComments: boolean;
    htmlAllowedAttrs: string[];
    htmlAllowedEmptyTags: string[];
    htmlAllowedStyleProps: string[];
    htmlAllowedTags: string[];
    htmlDoNotWrapTags: string[];
    htmlExecuteScripts: boolean;
    htmlIframeSandbox: string | null;
    htmlIgnoreCSSProperties: string[];
    htmlRemoveTags: string[];
    htmlSimpleAmpersand: boolean;
    htmlUntouched: boolean;
    iconsTemplate: string;
    iframe: boolean;
    iframeDefaultStyle: string;
    iframeStyle: string;
    iframeStyleFiles: string[];
    indentMargin: number;
    initOnClick: boolean;
    keepFormatOnDelete: boolean;
    multiLine: boolean;
    preserveTabSpaces: boolean;
    pasteAllowLocalImages: boolean;
    pasteAllowedStyleProps: string[];
    pasteDeniedAttrs: string[];
    pasteDeniedTags: string[];
    pastePlain: boolean;
    placeholderText: string;
    pluginsEnabled: string[];
    pluginsDisabled: string[];
    popupButtons: string[];
    /**
     * Lets users drag popups by a handle along their top edge and place them anywhere in the visible window.
     * The handle can take focus and the arrow keys move the popup. Default: false.
     */
    popupDraggable: boolean;
    requestHeaders: GenericObject<string>; 
    requestWithCORS: boolean;
    requestWithCredentials: boolean;
    scrollableContainer: string;
    shortcutsEnabled: string[];
    shortcutsHint: boolean;
    showFindAndReplace: boolean;
    spellcheck: boolean;
    tabIndex: number;
    tabSpaces: number;
    theme: string;
    toolbarBottom: boolean;
    toolbarButtons: object;
    toolbarButtonsEnabledOnEditorOff: string[];
    toolbarButtonsMD: Partial<ToolbarButtons>; 
    toolbarButtonsSM: Partial<ToolbarButtons>; 
    toolbarButtonsXS: Partial<ToolbarButtons>; 
    toolbarContainer: string; 
    toolbarInline: boolean;
    toolbarSticky: boolean;
    toolbarStickyOffset: number;
    toolbarVisibleWithoutSelection: boolean;
    tooltips: boolean;
    typingTimer: number;
    useClasses: boolean;
    width: string;
    zIndex: number;
    clearFormatOnEnterNewLine: boolean;
    cleanReduntantStyleOnGet: boolean;

    // Help
    helpSets: object[];

    // Image
    imageAddNewLine: boolean;
    imageAllowedTypes: string[];
    imageAltButtons: string[];
    imageCORSProxy: string;
    imageDefaultAlign: MediaAlign; 
    imageDefaultDisplay: DisplayType; 
    imageDefaultMargin: number;
    imageDefaultWidth: number;
    imageEditButtons: string[];
    imageInsertButtons: string[];
    imageMaxSize: number;
    imageMinWidth: number;
    imageMove: boolean;
    imageMultipleStyles: boolean;
    imageOutputSize: boolean;
    imagePaste: boolean;
    imagePasteProcess: boolean;
    imageResize: boolean;
    imageResizeWithPercent: boolean;
    imageRoundPercent: boolean;
    imageSizeButtons: string[];
    imageSplitHTML: boolean;
    imageStyles: GenericObject<string>; 
    imageTUIOptions: object;
    imageTextNear: boolean;
    imageUpload: boolean;
    imageUploadMethod: string; 
    imageUploadParam: string;
    imageUploadParams: object;
    imageUploadRemoteUrls: boolean;
    imageUploadToS3: object;
    imageUploadURL: string;

    // Image Manager
    imageManagerDeleteMethod: DeleteMethod; 
    imageManagerDeleteParams: object;
    imageManagerDeleteURL: string;
    imageManagerLoadMethod: GetMethod; 
    imageManagerLoadParams: object;
    imageManagerLoadURL: string;
    imageManagerPageSize: number;
    imageManagerPreloader: string;
    imageManagerScrollOffset: number;
    imageManagerToggleTags: boolean;

    // Inline Style
    inlineStyles: GenericObject<string>; 

    // Inline Class
    inlineClasses: GenericObject<string>; 

    // Language
    language: string;

    // Line Breaker
    lineBreakerHorizontalOffset: number;
    lineBreakerOffset: number;
    lineBreakerTags: string[];

    // Link
    linkAlwaysBlank: boolean;
    linkAlwaysNoFollow: boolean;
    linkAttributes: GenericObject; 
    linkAutoPrefix: string;
    linkConvertEmailAddress: boolean;
    linkEditButtons: string[];
    linkInsertButtons: string[];
    linkList: GenericObject<string>[]; 
    linkMultipleStyles: boolean;
    linkNoOpener: boolean;
    linkNoReferrer: boolean;
    linkStyles: GenericObject<string>; 
    linkText: boolean;
    linkPhonePattern: RegExp | string;
    linkPhoneExample: string;
    linkPhoneErrorMessage: string;
    linkEmailDomains: string[];

    // Paragraph Format
    lineHeights: GenericObject<string> | LineHeightObj[];
    paragraphDefaultSelection: string;
    paragraphFormat: GenericObject<string>;
    paragraphFormatSelection: boolean;
    paragraphMultipleStyles: boolean;
    paragraphStyles: GenericObject<string>;

    // Paint Format
    /** Keeps paint mode on after the formatting is applied, until it's turned off or Escape is pressed. Default `false`. */
    paintFormatContinuous: boolean;

    // Lists
    listAdvancedTypes: boolean;
    preserveListLineOnBackspace: boolean;
    preserveListMarkerStyle: boolean;

    // Quick Insert
    quickInsertButtons: string[];
    quickInsertEnabled: boolean;
    quickInsertTags: string[];

    // Font Awesome
    faButtons: string[];
    fontAwesomeSets: object;
    fontAwesomeTemplate: string;

    // Special Characters
    specialCharButtons: string[];
    specialCharactersSets: SpecialCharacterSet[]; 

    // SCAYT Spell Checker
    scaytAutoload: boolean;
    scaytCustomerId: string;
    scaytOptions: object;

    // Save
    saveInterval: number;
    saveMethod: string; 
    saveParam: string;
    saveParams: object;
    saveURL: string;

    // Table
    tableCellMultipleStyles: boolean;
    tableCellStyles: GenericObject<string>; 
    tableColors: string[];
    tableColorsButtons: string[];
    tableColorsStep: number;
    tableEditButtons: string[];
    tableInsertButtons: string[];
    tableInsertHelper: boolean;
    tableInsertHelperOffset: number;
    tableInsertMaxSize: number;
    tableMultipleStyles: boolean;
    tableResizer: boolean;
    tableHorizontalResizer: boolean,
    tableVerticalResizer: boolean,
    tableResizerOffset: number;
    tableResizingLimit: number;
    tableStyles: GenericObject<string>; 
    tableDefaultWidth: string,
    tableDefaultAlign: string,
    tableDefaultHeight: string,
    tableDefaultBGColor: string,
    tableDefaultBorderColor: string,
    tableDefaultBorderWidth: string,
    tableDefaultBorderStyle: string,
    tableBorderStyle: string[],
    proportionalTableResize: boolean,
    enableTableSelection: boolean,

    // Video
    videoAllowedProviders: string[];
    videoAllowedTypes: string[];
    videoDefaultAlign: string; 
    videoDefaultDisplay: string; 
    videoDefaultWidth: number;
    videoEditButtons: string[];
    videoInsertButtons: string[];
    videoMaxSize: number;
    videoMove: boolean;
    videoResize: boolean;
    videoResponsive: boolean;
    videoSizeButtons: string[]; 
    videoSplitHTML: boolean;
    videoTextNear: boolean;
    videoUpload: boolean;
    videoUploadMethod: string; 
    videoUploadParam: string;
    videoUploadParams: object;
    videoUploadToS3: object; 
    videoUploadURL: string;

    // Word
    wordAllowedStyleProps: string[];
    wordDeniedAttrs: string[];
    wordDeniedTags: string[];
    wordPasteKeepFormatting: boolean;
    wordPasteModal: boolean;
    wordExportFileName: string;
    retainLineBreaksInCellsOnWrap: boolean;

    showChangesEnabled: boolean;
    trackChangesEnabled: boolean;
    [key: string]: any;

    // Filestack
    filestackOptions: object;

    //page break
    exportPageBreak: boolean;

    //link to anchor
    anchorEditButtons: string[];

    // import from word
    importFromWordMammoth: any;
    importFromWordMaxFileSize: number;
    importFromWordFileTypesAllowed: string[];
    importFromWordUrlToUpload: string;
    importFromWordEnableImportOnDrop: boolean;

    // AI Assist
    aiAssistEndpoint: string;
    aiAssistHeaders: GenericObject<string>;
    aiAssistRequest: ((data: {
      prompt?: string;
      context?: string;
      question?: string;
      session_id?: string;
      question_order_number?: number;
      autoComplete?: boolean;
      /** Present only on a "Try again" replay, so the handler can force a fresh answer for an identical prompt. */
      regenerate?: boolean;
      // AI Chat additive fields — only present when actually set/truthy by the caller.
      // webSearchEnabled/reasoningEnabled arrive already normalized: a capability the
      // model named in `model` declares false in `aiChatModels` never reaches this handler.
      webSearchEnabled?: boolean;
      model?: string;
      reasoningEnabled?: boolean;
      files?: AiChatFile[];
      referenceUrls?: string[];
      // Speech-to-text dictation fields — only present when speechToText is true.
      speechToText?: boolean;
      audio?: Blob;
      audioType?: string;
      lang?: string;
    }, signal: AbortSignal, onChunk?: (chunk: string) => void) => Promise<string | { answer: string; session_id?: string; webSearchUsed?: boolean }>) | null;
    aiAssistDataKeys: GenericObject<string> | null;
    aiAssistAdditionalData: GenericObject<any> | null;
    aiAssistResponseParserPath: string | null;
    aiAssistToneOptions: AiAssistOption[];
    aiAssistTranslateOptions: AiAssistOption[];
    aiAssistPromptTemplate: string;
    aiSpeechToText: boolean;
    aiSpeechToTextWaveform: boolean;
    aiSpeechToTextListeningText: string;
    aiSpeechToTextMaxDuration: number;
    aiSupplementalTermsAccepted: boolean;

    // Accessibility checker
    /** The conformance level checked: rules above it do not run. Default 'AA'. */
    accessibilityCheckerLevel: A11yLevel;
    /** Changes to the rules: an entry with a known id patches that rule (for example to switch it off or change its options), and an entry with a new id and a whole rule adds one. Default []. */
    accessibilityCheckerRules: A11yRuleEntry[];
    /** Whether the image alt text dialog offers "Mark as decorative", and the checker offers it as a repair. Default true. */
    accessibilityCheckerAllowDecorativeImages: boolean;
    /** Returns the "Learn more" link for a finding, replacing the rule's own. A non-string return, or a throw, falls back to the rule's link. Default null. */
    accessibilityCheckerHelpUrl: ((this: FroalaEditor, issue: A11yIssue) => string | null | undefined | void) | null;
    /** Whether the content is scanned again shortly after it changes. Default false. */
    accessibilityCheckerAutoCheck: boolean;
    /** The most findings one scan reports; the list is marked as capped when there are more. Default 500. */
    accessibilityCheckerMaxIssues: number;
    /** A document with more elements than this shows the checker's busy state before scanning. Default 2000. */
    accessibilityCheckerBusyThreshold: number;
    /** A window this narrow (in px) or narrower docks the checker popup to the bottom of the screen. Default 480. */
    accessibilityCheckerDockWidth: number;
    // Editor-content ghost-text autocomplete ("Smart Compose"-style continuation suggestions, FROALA-854)
    inlineSuggestions: boolean;
    inlineSuggestionsDelay: number;
    inlineSuggestionsPromptTemplate: string;

    // AI Chat
    /** Initial state of the AI Chat web-search toggle. Only a request: it is forced off when the selected model in aiChatModels declares `webSearch: false`. */
    aiChatWebSearchEnabled: boolean;
    /** Selectable model catalogue for the composer's Model picker. Empty (default) hides the model dropdown entirely. */
    aiChatModels: AiChatModel[];
    /** modelName (not displayName) selected when the panel opens; null or an unrecognized name falls back to the first entry of aiChatModels. */
    aiChatDefaultModel: string | null;
    /** Initial state of the AI Chat reasoning toggle. Only a request: it is forced off when the selected model in aiChatModels declares `reasoning: false`. */
    aiChatReasoningEnabled: boolean;
    /** Whether AI Chat requests responses via requestAnswerStream (true) or requestAnswer (false). */
    aiChatStreamResponse: boolean;
    /** Upload File extensions accepted by the AI Chat context menu. */
    aiChatSupportedFileTypes: string[];
    /** Client-side max upload size (MB) guard for the AI Chat "Upload File" context source. */
    aiChatMaxFileSizeMB: number;
    /** Whether ready "Reference URL" sources are also folded into the outgoing context/prompt text, in addition to always being sent as their own referenceUrls field. */
    aiChatIncludeReferenceUrlsInContext: boolean;
    /** Initial AI Chat panel width in px; null uses the CSS default. Not persisted by the library — see the aiAssist.chatPanelResized event. */
    aiChatPanelWidth: number | null;
    /** Max width in px the AI Chat panel can be resized to; null uses the built-in default (640px). */
    aiChatPanelMaxWidth: number | null;
    /** Custom intro text for the AI Chat empty-state welcome body; null uses the built-in default intro. Always HTML-escaped, never translated or rendered as markup. */
    aiChatWelcomeMessage: string | null;

    // AI Improve Writing
    aiImproveWritingPrompt: string;

    // Selection-triggered popup — shared by collabAddComment
    // and aiImproveWriting; see drag_select_controls.js.
    selectionActionButtons: string[];

    // Code Snippet
    codeSnippetLanguage: { [key: string]: string };
    codeSnippetDefaultLanguage: string;

    // Filerobot
    filerobotOptions: FilerobotOptions;
    FilerobotImageEditor: any;

    // Collaborative
    collabConfig: Partial<CollabConfig>;
  }

  export interface FroalaEvents {
    blur: (this: FroalaEditor) => void;
    click: (this: FroalaEditor, clickEvent: any) => void;
    contentChanged: (this: FroalaEditor) => void;
    destroy: (this: FroalaEditor) => void;
    drop: (this: FroalaEditor, dropEvent: any) => void;
    focus: (this: FroalaEditor) => void;
    initialized: (this: FroalaEditor) => void;
    initializationDelayed: (this: FroalaEditor) => void;
    input: (this: FroalaEditor, inputEvent: any) => void;
    keydown: (this: FroalaEditor, keydownEvent: any) => void;
    keypress: (this: FroalaEditor, keypressEvent: any) => void;
    keyup: (this: FroalaEditor, keyupEvent: any) => void;
    mousedown: (this: FroalaEditor, mousedownEvent: any) => void;
    mouseup: (this: FroalaEditor, mouseupEvent: any) => void;
    shortcut: (this: FroalaEditor, event: Event, commandName: string, shortcutValue: any) => void;
    touchstart: (this: FroalaEditor, touchstartEvent: any) => void;
    touchend: (this: FroalaEditor, touchendEvent: any) => void;
    'buttons.refresh': (this: FroalaEditor) => boolean;
    //character count event
    'charCounter.exceeded': (this: FroalaEditor) => void;
    'charCounter.update': (this: FroalaEditor) => void;
    //word count event
    'wordCounter.exceeded': (this: FroalaEditor) => void;
    'wordCounter.update': (this: FroalaEditor) => void;
    //code view event
    'codeView.update': (this: FroalaEditor) => void;
    //find and replace event
    'findandreplace.onReplaceAll': (this: FroalaEditor, replacements: Array<{ oldValue: string, newValue: string }>) => void;
    'findandreplace.onReplace': (this: FroalaEditor, oldValue: string, newValue: string) => void;
    'findandreplace.beforeClose': (this: FroalaEditor) => boolean;
    'findandreplace.beforeOnReplace': (this: FroalaEditor) => boolean;
    //commands event
    'commands.after': (this: FroalaEditor, cmd: any, param1?: any, param2?: any) => void;
    'commands.before': (this: FroalaEditor, cmd: any, param1?: any, param2?: any) => void;
    'commands.mousedown': (this: FroalaEditor, button: any) => void;
    'commands.redo': (this: FroalaEditor) => void;
    'commands.undo': (this: FroalaEditor) => void;
    //html event
    'html.afterGet': (this: FroalaEditor) => void;
    'html.beforeGet': (this: FroalaEditor) => void;
    'html.processGet': (this: FroalaEditor, el: Element) => void;
    'html.get': (this: FroalaEditor, html: HTMLElement) => void;
    'html.set': (this: FroalaEditor) => void;
    'html.beforeSet': (this: FroalaEditor, html: string) => boolean | void;
    //markdown events
    'markdown.beforeGet': (this: FroalaEditor) => boolean | void;
    'markdown.afterGet': (this: FroalaEditor, markdown: string) => void;
    'markdown.beforeSet': (this: FroalaEditor, markdown: string) => boolean | void;
    'markdown.set': (this: FroalaEditor) => void;
    //image events
    'image.beforePasteUpload': (this: FroalaEditor, img: Image) => boolean;
    'image.beforeRemove': (this: FroalaEditor, img: any) => boolean;
    'image.beforeUpload': (this: FroalaEditor, files: any) => boolean;
    'image.hideResizer': (this: FroalaEditor, images: any) => boolean;
    'image.error': (this: FroalaEditor, error: object, response: any) => void;
    'image.inserted': (this: FroalaEditor, img: object, response: any) => void;
    'image.loaded': (this: FroalaEditor, img: object) => void;
    'image.removed': (this: FroalaEditor, img: object) => void;
    'image.replaced': (this: FroalaEditor, img: object, response: any, old_src: string) => void;
    'image.resize': (this: FroalaEditor, img: object) => void;
    'image.resizeStart': (this: FroalaEditor, img: object) => void;
    'image.resizeEnd': (this: FroalaEditor, img: object) => void;
    'image.uploaded': (this: FroalaEditor, response: any) => boolean;
    'image.uploadedToS3': (this: FroalaEditor, link: URL, key: string, response: any) => void;
    'filestack.uploadedToFilestack': (this: FroalaEditor, response: any) => boolean;
    'filestack.uploadFailedToFilestack': (this: FroalaEditor, response: any) => boolean;
    'filestack.filestackPickerClosed': (this: FroalaEditor, response: any) => boolean;
    'filestack.filestackPickerOpened': (this: FroalaEditor, response: any) => boolean;
    //imagemanager event
    'imageManager.beforeDeleteImage': (this: FroalaEditor, img: object) => void;
    'imageManager.error': (this: FroalaEditor, error: object, response: any) => void;
    'imageManager.imageDeleted': (this: FroalaEditor, data: object) => void;
    'imageManager.imageLoaded': (this: FroalaEditor, img: object) => void;
    'imageManager.imagesLoaded': (this: FroalaEditor, data: any) => void;
    //link event
    'link.bad': (this: FroalaEditor, original_href: string) => void;
    'link.beforeInsert': (this: FroalaEditor, link: string, text: string, attrs: object) => boolean;
    'link.beforeRemove': (this: FroalaEditor, link: string, text: string, attrs: object) => boolean;
    //paint format event
    /** Paint formatting was applied to the selection. */
    'paintFormat.applied': (this: FroalaEditor, format: PaintFormatData) => void;
    /** Paint mode ended. */
    'paintFormat.end': (this: FroalaEditor) => void;
    /** Paint mode started, with the formatting that was copied. */
    'paintFormat.start': (this: FroalaEditor, format: PaintFormatData) => void;
    //paste event
    'paste.after': (this: FroalaEditor) => void;
    'paste.afterCleanup': (this: FroalaEditor, clipboard_html: string) => void;
    'paste.before': (this: FroalaEditor, original_event: any, clipboard_data?: any) => boolean;
    'paste.beforeCleanup': (this: FroalaEditor, clipboard_html: string) => void;
    'paste.wordPaste': (this: FroalaEditor, clipboard_html: string) => void;
    // popups events
    [hidepopup: `popups.hide${string}`]: (this: FroalaEditor) => void;
    [showpopup: `popups.show${string}`]: (this: FroalaEditor) => void;
    //position event
    'position.refresh': (this: FroalaEditor) => void;
    //save event
    'save.after': (this: FroalaEditor, data: any) => void;
    'save.before': (this: FroalaEditor, html: string) => boolean;
    'save.error': (this: FroalaEditor, error: string, response: object) => void;
    // AI Assist events
    'aiAssist.beforeInsert': (this: FroalaEditor, responseContent: string) => boolean;
    'aiAssist.afterInsert': (this: FroalaEditor) => void;
    // AI Improve Writing events
    'aiAssist.improveWritingStarted': (this: FroalaEditor) => void;
    'aiAssist.improveWritingResponse': (this: FroalaEditor, answer: string) => void;
    'aiAssist.reviewStarted': (this: FroalaEditor, sessionId: string) => void;
    'aiAssist.hunkResolved': (this: FroalaEditor, payload: { changeId: string; action: 'accept' | 'reject' }) => void;
    'aiAssist.reviewEnded': (this: FroalaEditor, sessionId: string) => void;
    // Fired once per AI-proposed hunk when collaboration is active and the
    // user confirms the collaboration review popup in Suggesting mode — the
    // collaborative plugin listens for this to create one tracked suggestion
    // per hunk. Not fired outside collaboration/Suggesting mode.
    'aiAssist.beforeHunkInsert': (this: FroalaEditor, payload: { range: Range; hunk: { type: 'del' | 'ins' | 'replace'; originalText?: string; insertedText?: string; insertedHtml?: string } }) => void;
    // AI Chat events
    /** Fired on AI Chat panel drag-resize. The library does not persist width itself — listen here and pass it back via aiChatPanelWidth on next init. */
    'aiAssist.chatPanelResized': (this: FroalaEditor, payload: { width: number }) => void;
    /** Fired before an AI Chat response's content is applied to the document. Returning false cancels the insert, same as aiAssist.beforeInsert. */
    'aiAssist.chatBeforeApply': (this: FroalaEditor, content: string) => boolean | void;
    /** Fired after an AI Chat response's content has been applied to the document. */
    'aiAssist.chatAfterApply': (this: FroalaEditor) => void;
    /** Fired by editor.dockPanel/editor.collaborative when a right-docked panel opens, so any other registered/coexisting panel hides itself. Internal coordination — not typically handled directly. */
    'dockPanel.opening': (this: FroalaEditor, id: string) => void;
    // Accessibility checker events
    /** Fired before a scan. Returning false cancels it and the scan reports no findings. */
    'accessibilityChecker.beforeCheck': (this: FroalaEditor) => boolean | void;
    /** Fired after a scan with its findings. Returning an array replaces them, which is how a host drops findings it knows are not worth showing. */
    'accessibilityChecker.checked': (this: FroalaEditor, issues: A11yIssue[]) => A11yIssue[] | void;
    /** Fired when a rule throws, or a configured rule is not a whole rule, or a repair throws. The other rules still run. */
    'accessibilityChecker.ruleError': (this: FroalaEditor, ruleId: string, error: Error) => void;
    /** Fired when the checker popup opens. */
    'accessibilityChecker.shown': (this: FroalaEditor) => void;
    /** Fired when the checker popup closes. */
    'accessibilityChecker.hidden': (this: FroalaEditor) => void;
    /** Fired when a finding becomes the one the popup shows: opening, stepping, ignoring or repairing. */
    'accessibilityChecker.issueFocused': (this: FroalaEditor, issue: A11yIssue) => void;
    /** Fired when a finding is ignored for the session. */
    'accessibilityChecker.ignored': (this: FroalaEditor, issue: A11yIssue) => void;
    /** Fired before a repair is applied, with the value entered. Returning false cancels it, and no other event follows. */
    'accessibilityChecker.beforeRepair': (this: FroalaEditor, issue: A11yIssue, value: any) => boolean | void;
    /** Fired after a repair changed the content and the content was scanned again. */
    'accessibilityChecker.repaired': (this: FroalaEditor, issue: A11yIssue) => void;
    /** Fired when a repair refused the value, with the reason shown to the user. The content is unchanged. */
    'accessibilityChecker.repairRejected': (this: FroalaEditor, issue: A11yIssue, reason: string) => void;
    // Code Snippet events
    'codeSnippet.beforeInsert': (this: FroalaEditor, code: string) => string | boolean;
    'codeSnippet.afterInsert': (this: FroalaEditor, html: string) => void;
    'codeSnippet.beforeUpdate': (this: FroalaEditor, $codeBlock: any) => boolean | void;
    'codeSnippet.afterUpdate': (this: FroalaEditor, $codeBlock: any) => void;
    'codeSnippet.beforeRemove': (this: FroalaEditor, el: Element) => boolean | void;
    //snapshot event
    'snapshot.after': (this: FroalaEditor) => void;
    'snapshot.before': (this: FroalaEditor) => void;
    //table event
    'table.inserted': (this: FroalaEditor, table: Element) => void;
    'table.resized': (this: FroalaEditor, table: Element) => void;
    //toolbar event
    'toolbar.esc': (this: FroalaEditor) => boolean;
    'toolbar.focusEditor': (this: FroalaEditor) => boolean;
    'toolbar.hide': (this: FroalaEditor) => boolean;
    'toolbar.show': (this: FroalaEditor) => boolean;
    //video event
    'video.codeError': (this: FroalaEditor, code: string) => void;
    'video.inserted': (this: FroalaEditor, $video: any) => void;
    'video.replaced': (this: FroalaEditor, $video: any, response?: any, old_src?: string) => void;
    'video.linkError': (this: FroalaEditor, link: string) => void;
    'video.removed': (this: FroalaEditor, $video: any) => void;
    'video.loaded': (this: FroalaEditor, $video: any) => void;
    'video.uploaded': (this: FroalaEditor, response: object) => void;
    'video.uploadedToS3': (this: FroalaEditor, link: string, key: string, response: object) => void;
    'video.beforeUpload': (this: FroalaEditor, $video: any) => boolean;
    'video.beforeRemove': (this: FroalaEditor, $video: any) => boolean;
    'video.hideResizer': (this: FroalaEditor) => boolean;
    'video.resizeStart': (this: FroalaEditor, $video: any) => void;
    'video.resizeEnd': (this: FroalaEditor, $video: any) => void;
    //quick insert event
    'quickInsert.commands.after': (this: FroalaEditor, cmd: any) => void;
    'quickInsert.commands.before': (this: FroalaEditor, cmd: any) => boolean;
    //url event
    'url.linked': (this: FroalaEditor, link: string) => void;
    //window event
    'window.copy': (this: FroalaEditor) => void;
    'window.cut': (this: FroalaEditor) => void;
    //filemanager event
    'filesManager.beforeUpload': (this: FroalaEditor, files: any[]) => boolean;
    'filesManager.error': (this: FroalaEditor, error: object, response: object) => boolean;
    'filesManager.uploaded': (this: FroalaEditor, response: any) => boolean;
    'filesManager.uploadedToS3': (this: FroalaEditor, link: string, key: string, response: object) => boolean;
    //embedly event
    'embedly.beforeRemove': (this: FroalaEditor, embeded: object) => void;
    //file event
    'file.beforeUpload': (this: FroalaEditor, files: string) => boolean;
    'file.error': (this: FroalaEditor, error: object, response: any) => boolean;
    'file.inserted': (this: FroalaEditor, file: object, response: any) => void;
    'file.unlink': (this: FroalaEditor, link: Object) => boolean;
    'file.uploaded': (this: FroalaEditor, response: any) => boolean;
    'file.uploadedToS3': (this: FroalaEditor, link: any, key: any, response: any) => void;
    //edit event
    'edit.on': (this: FroalaEditor) => void;
    'edit.off': (this: FroalaEditor) => void;
    //element event
    'element.dropped': (this: FroalaEditor, element: object) => void;
    'cell.replaced': (this: FroalaEditor, oldCell: any, newCell: any) => void;
    [key: string]: (this:FroalaEditor, ...args: any[]) => any;
    //export event
    'word.beforeExport': (this: FroalaEditor, html: string) => string;
    'word.afterExport': (this: FroalaEditor, html: string) => void;
    //page break
    'pageBreak.beforeInsert': (this: FroalaEditor) => boolean;

    // link to anchor
    'anchor.beforeInsert': (this: FroalaEditor, link: string, text: string) => boolean;
    'anchor.beforeRemove': (this: FroalaEditor, link: string) => boolean;

    // import from word
    'word.beforeImport': (this: FroalaEditor, file: object) => string;
    'word.afterImport': (this: FroalaEditor, html: string) => void;
    // Filerobot events
    'filerobot.beforeOpen': (this: FroalaEditor) => boolean;
    'filerobot.opened': (this: FroalaEditor, filerobotInstance: any) => void;
    'filerobot.closed': (this: FroalaEditor) => void;
    'filerobot.beforeSave': (this: FroalaEditor, editedImageObject: FilerobotImageObject) => boolean;
    'filerobot.saved': (this: FroalaEditor, editedImageObject: FilerobotImageObject) => void;

    // Collaborative events
    'collab.modeChanged': (this: FroalaEditor, newMode: string, prevMode: string) => void;
    'collab.connectionStatus': (this: FroalaEditor, status: 'connecting' | 'connected' | 'disconnected') => void;
    'collab.synced': (this: FroalaEditor) => void;
    'collab.remoteContentChanged': (this: FroalaEditor) => void;
    'collab.panelStateChanged': (this: FroalaEditor, state: CollabPanelState, previousState: CollabPanelState, origin: 'user' | 'coexistence') => void;
    'version:create': (this: FroalaEditor, record: CollabVersionRecord) => void;
    'version:autosave': (this: FroalaEditor, record: CollabVersionRecord) => void;
    'version:restore': (this: FroalaEditor, record: CollabVersionRecord) => void;
    'version:delete': (this: FroalaEditor, record: CollabVersionRecord) => void;
    'version:rename': (this: FroalaEditor, record: CollabVersionRecord) => void;
    'version:compareEnter': (this: FroalaEditor, selectedId: string, targetId: string) => void;
    'version:compareExit': (this: FroalaEditor) => void;
    'version:listUpdated': (this: FroalaEditor, list: CollabVersionRecord[]) => void;
  }

  export interface FilesManager {
    _init(): void;
    showInsertPopup(rerender: any): void;
    showLayer(name: any): void;
    refreshUploadButton(button: any): void;
    refreshByURLButton(button: any): void;
    upload(file: any, files: any, image_placeholder: any, index: any): boolean;
    insertByURL(): void;
    insertAllFiles(): void;
    deleteAllFiles(): void;
    get(): any;
    getEl(): any;
    insert(index: any, fileKeys: any): void;
    showProgressBar(no_message: any): void;
    remove(image: any): void;
    hideProgressBar(dismiss: any): void;
    applyStyle(val: any, imageStyles: any, multipleStyles: any): boolean;
    showAltPopup(): void;
    showSizePopup(): void;
    setAlt(alt: any): void;
    setSize(width: any, height: any): void;
    toggleCaption(): void;
    refreshEmbedButton($btn: any): void;
    insertEmbed(code: any): void;
    hasCaption(): boolean;
    exitEdit(force_exit: any): void;
    edit($img: any): void;
    cancelFileInsert(): void;
    minimizePopup(current_index: any): void;
    editImage(index: any): void;
    saveImage($img: any): void;
    _showErrorMessage(message: any): void;
    _showFileErrorMessage(message: any, index: any): void;
    getFileThumbnail(index: any, file: any, update: any): void;
    deleteFile(index: any): void;
    checkAutoplay(index: any): void;
    checkInsertAllState(): void;
    _disableInsertCheckbox(): void;
    _getFileType(file: any): any;
    isChildWindowOpen(): boolean;
    setChildWindowState(childWindowState: any): void;
    resetAllFilesCheckbox(): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Image {
    _init(): void;
    showInsertPopup(): void;
    showLayer(name: any): void;
    refreshUploadButton($btn: any): void;
    refreshByURLButton($btn: any): void;
    align(alignType: AlignType): object;
    applyStyle(className: string): object;
    display(displayType: DisplayType): any;
    get(): object;
    insert(link: string, sanitize: boolean, data: { [key: string]: any }, existingImage: any, response?: object): object;
    remove(image: any): object;
    setAlt(alternateText: string): object;
    setSize(width: string, height: string): object;
    upload(images: any[], $image_placeholder: any, extra_params: any): object;
    insertByURL(): void;
    refreshAlign($btn: any): void;
    refreshAlignOnShow($btn: any): void;
    refreshDisplayOnShow($btn: any): void;
    replace(): void;
    back(): void;
    getEl(): object;
    showProgressBar(no_message: any): void;
    hideProgressBar(dismiss: any): void;
    applyStyle(val: any, imageStyles: any, multipleStyles: any): object;
    showAltPopup(): void;
    showSizePopup(): void;
    toggleCaption(): void;
    hasCaption(): void;
    exitEdit(force_exit: boolean): boolean;
    edit($img: any): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface ImageFilerobot {
    _init(): void;
    launch(editor: FroalaEditor, callFromImagePlugin: boolean): void;
  }

  export interface CharCounter {
    _init(): boolean;
    // Returns the number of characters in the editor.
    count(): number;
  }

  export interface WordCounter {
    _init(): boolean;
    // Returns the number of words in the editor.
    wordCount(): number;
    [key: string]: (...args: any[]) => any;
  }

  interface Apply<T> {
    apply(value: string): object | void;
  }

  export type MediaAlign = 'left' | 'right' | 'center';
  export type AlignType = 'left' | 'right' | 'center' | 'justify';

  export interface Align {
      // Set the alignment of the selected paragraphs.
      apply(alignType: AlignType): object;
      // Refresh the alignment of the selected paragraphs.
      refresh(button: Element): object;
      refreshOnShow(button: any, dropdown: any): void;
      refreshForToolbar(button: any): void;
      options: {
        center: string, 
        justify: string,
        left: string,
        right: string
      }
    }

  export interface Button {
    _init(): void;
    // Adds buttons into existing toolbar.
    addButtons(buttons: any): object;
    // Refreshes the state of the buttons in the toolbar.
    bulkRefresh(): void;
    // Builds a list of commands to a button list represented as a HTML string.
    buildList(buttons: string[]): string;
    // Builds a list of commands to a button list represented as a HTML string.
    buildGroup(): void;
    // Attaches the event callbacks.
    bindCommands(element: Element): void;
    // Refreshes the state of active command/button.
    refresh(button: Element): void;
    // Hides all the active dropdowns.
    hideActiveDropdowns(element: Element): void;
    build: (command: any, info: any, visible: any) => string;
    exec: ($btn: any) => void;
    click: ($btn: any) => void;
    getButtons: (selector: any, search_dropdowns: any) => any;
    getPosition: ($elm: any) => { left: any; top: any };
  }

  export interface Clean {
    _init(): void;
    // Cleans dirty HTML to clean HTML ready to be inserted into the editor.
    html(dirtyHtml: string): string;
    // Cleans the tables.
    tables(): void;
    // Cleans the lists.
    lists(): void;
    // Cleans the invisible spaces.
    invisibleSpaces(dirtyHtml: string): void;
    toHTML5(): void;
    exec(html: string, func: any, parse_head: any): any;
  }

  export interface CodeView {
    _init(): boolean;
    // Find if code view mode is active.
    isActive(): boolean;
    // Get the HTML edited inside the code view mode.
    get(): string;
    // Toggle between the code and text view.
    toggle(): object;
    [key: string]: (...args: any[]) => any;
  }

  export interface Colors {
    // Set the background color of the selected text.
    background(color: string): object;
    // Set the text color of the selected text.
    text(value: string): object;
    // Hides the color picker popup.
    back(): void;
    showColorsPopup(cmd_type: any): void;
    customColor(tab: any): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Commands {
    exec(cmd: any, params?: any): any;
    // Format the selected text as bold.
    bold(): object;
    // Clean any formatting on the selected text.
    clearFormatting(): object;
    // Indent more the selected paragraphs.
    indent(): object;
    // Insert a horizontal line at the cursor position.
    insertHR(): object;
    // Format the selected text as italic.
    italic(): object;
    // Indent less the selected paragraphs.
    outdent(): object;
    // Executes the redo action.
    redo(): object;
    // Show the inline toolbar at the cursor position.
    show(): object;
    // Format the selected text as strike through.
    strikeThrough(): object;
    // Format the selected text as subscript.
    subscript(): object;
    // Format the selected text as superscript.
    superscript(): object;
    // Format the selected text as underline.
    underline(): object;
    // Executes the undo action.
    undo(): object;
    // Executes the selectAll action.
    selectAll(): object;
    // Show more text actions toolbar.
    moreText(): object;
    // Show more paragraph actions toolbar.
    moreParagraph(): object;
    // Show more rich text actions toolbar.
    moreRich(): object;
    // Show more miscellaneous actions toolbar.
    moreMisc(): object;
    //Show more track changes actions toolbar.
    moreTrackChanges(): object;
    [key: string]: (...args: any[]) => any;
  }

  export interface Core {
    _init(): void;
    // Creates a XHR object with the specified parameters.
    getXHR(url: string, method: string): XMLHttpRequest;
    // CSS style to be injected inside the iframe of the editor when the iframe option is used.
    injectStyle(style: string): object;
    // Check if the editor is empty.
    isEmpty(): boolean;
    // Check if the both editor instances are same.
    sameInstance(object: Element): boolean;
    hasFocus(): boolean;
  }

  export interface Cursor {
    // Trigger backspace action at the cursor position.
    backspace(): object;
    // Trigger enter action at the cursor position.
    enter(shiftPressed: boolean): object;
    // Trigger delete action at the cursor position.
    del(): object;
    // Find if the cursor is at the end.
    isAtEnd(): boolean;
    // Find if the cursor is at the start.
    isAtStart(): boolean;
  }

  export interface Edit {
    _init(): void;
    // Disable editor by removing the contenteditable attribute.
    off(): object;
    // Enable editor by adding the contenteditable attribute.
    on(): object;
    // Find if the edit is disabled.
    isDisabled(): boolean;
    // Disables the edit functionality.
    disableDesign(): void;
  }

  export interface EditInPopup {
    _init(): void;
    // Update the texts in popup.
    update(): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Embedly {
    _init(): boolean;
    // Add the embedly to editor.
    add(url: string): void;
    // Hides the insert popup and shows inline menu for currently selected embedly.
    back(): void;
    // Gets the currently embedly instance.
    get(): void;
    // Inserts the embedly into editor from popup.
    insert(): void;
    // Removes the currently selected embedly instance.
    remove(): void;
    // Shows insert popup.
    showInsertPopup(): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Emoticons {
    _init(): void;
    // Insert an emoticon at the cursor position.
    insert(emoticon: string, image?: string): object;
    // Insert an emoticon at the cursor position.
    setEmoticonCategory(categoryId: string): void;
    showEmoticonsPopup(): void;
    back(): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Events {
    _init(): void;
    // Check if blur events are active.
    blurActive(): boolean;
    // Binds the click event for given element.
    bindClick(element: Element, selector: string, handler: () => void): void;
    // Trigger events and chain the pass the returned value between the assigned events.
    chainTrigger(name: string, eventParams: object, force: boolean): object;
    // Disables the blur and focus events.
    disableBlur(): object;
    // Enables the blur and focus events.
    enableBlur(): object;
    // Focus into the editor.
    focus(): object;
    // Register an event.
    on(name: string, callback: (event: any, param1?: any, param2?: any) => void | boolean, first?: boolean): object;
    // Triggers an event.
    trigger(name: string, args: any[], force?: boolean): object;
    $on($el: any, evs: string, selector: any, callback: any, shared: any): void;
    $off(): void;
  }

  export interface File {
    _init(): void;
    // Insert the link to a file at the cursor position.
    insert(link: string, text: string, response: object): object;
    // Upload the passed file to the server.
    upload(files: any[]): object;
    showInsertPopup(): void;
    back(): void;
    showProgressBar(): void;
    hideProgressBar(dismiss: any): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface FindReplace {
    findMatch(fullText: string, regex: RegExp): RegExpExecArray | null;
    findMatches(searchText: string): void;
    findNextMatch(index: number): void;
    findPreviousMatch(index: number): void;
    replaceMatch(replaceText: string): void;
    replaceMatches(replaceText: string): void;
    getMatchesCount(): number;
    getCurrentMatch(): object;
    getCurrentMatchIndex(): number;
    showPopup(): void;
    hidePopup(): void;
  }

  export interface FontFamily {
    apply(value: string): object | void;
    refreshOnShow($btn: any, $dropdown: any): void;
    refresh($btn: any): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface FontSize {
    apply(value: string): object | void;
    refreshOnShow($btn: any, $dropdown: any): void;
    refresh($btn: any): void;
    showCustomPopup($btn: any): void;
    [key: string]: (...args: any[]) => any;
  }

  export type FormatAttributes = { [key: string]: any };

  export type DisplayType = 'block' | 'inline';

  export interface Format {
    // Apply format for the selection or at the insertion point.
    apply(tagName: string, attributes?: FormatAttributes): object;
    // Apply style for the selection or at the insertion point.
    applyStyle(cssProperty: string, cssAttributes?: string | FormatAttributes): object;
    // Check format for the selection or at the insertion point.
    is(tagName: string, attributes?: FormatAttributes): boolean;
    // Remove format for the selection or at the insertion point.
    remove(tagName: string, attributes?: FormatAttributes): object;
    // Remove style for the selection or at the insertion point.
    removeStyle(cssPropertyName: string): object;
    // Toggle format for the selection or at the insertion point.
    toggle(tagName: string, attributes?: FormatAttributes): object;
  }

  export interface Fullscreen {
    _init(): boolean;
    // Check the fullscreen state.
    isActive(): boolean;
    // Toggle fullscreen mode.
    toggle(): object;
    // Refresh
    refresh($btn: any): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Forms {
    _init(): void;
    applyStyle(className: string, formStyles: object, formMultipleStyles: boolean): void;
    updateInput(): void;
    getInput(): any;
    showUpdatePopup(): void;
    showEditPopup(input: any): void;
    back(): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Helpers {
    _init(): void;
    isMobile(): boolean;
    isAndroid(): boolean;
    isBlackberry(): boolean;
    isIOS(): boolean;
    isMac(): boolean;
    trailingSpaceToNbsp(text: string): string;
    isTouch(): boolean;
    isWindowsPhone(): boolean;
    scrollLeft(): number;
    scrollTop(): number;
    sanitizeURL(url: string): string;
    hasScriptScheme(url: string): boolean;
    purifyURL(url: string): string;
    isEmail(url: any): any;
    requestAnimationFrame(): any;
    getPX(val: any): number;
    screenSize(isBox: any): any;
    isArray(obj: any): boolean;
    RGBToHex(rgb: any): any;
    HEXtoRGB(hex: any): string;
    isURL(url: string): boolean;
    getAlignment($block: any): any;
    isInViewPort(el: any): boolean;
    isRGBColor(val: any): void;
    isValidHexColor(val: any): void;
    getSafariVersion(): number | null;
    getImagePopupPosition($el: any): { top: number; left: number };
    selectionBlocks(excludeSelectors?: string[], selectionBlocks?: any[]): any[];
    isHeadless(): boolean;
    isUserOpt(key: string): boolean;
    headlessDefault(key: string, value: any): void;
    guardHeadlessUI(pluginApi: any, methodNames: string[]): boolean;
    ensureHeadlessFocus(): void;
  }

  export interface HTML {
    cleanEmptyTags(): object;
    get(keepMarkers?: boolean, keepClasses?: boolean): string;
    getSelected(): string;
    unwrap(): void;
    wrap(temp: boolean, tables: boolean, blockquote: boolean): void;
    insert(html: string, clean?: boolean, doSplit?: boolean): object;
    set(html: string): object;
    defaultTag(): 'div' | 'p';
    isPreformatted(node: any, look_up: any): any;
    emptyBlocks(around_markers: any): any[];
    emptyBlockTagsQuery(): string;
    blockTagsQuery(): any;
    fillEmptyBlocks(around_markers: any): void;
    cleanWhiteTags(ignore_selection: any): boolean;
    cleanBlankSpaces(el: any): boolean;
    blocks(): any;
    getDoctype(doc: any): string;
    syncInputs(): void;
    escapeEntities(str: any): any;
    checkIfEmpty(): void;
    extractNode(html: string, tag: any): string;
    extractNodeAttrs(html: string, tag: any): any;
    extractDoctype(html: string): string;
    cleanBRs(): void;
    _init(): void;
    _setHtml($node: any, html: string): void;
  }

  export interface ImageManager {
    _init(): boolean;
    hide(): object;
    show(): object;
    [key: string]: (...args: any[]) => any;
  }

  export interface InlineClass {
    apply(value: string): void;
    refreshOnShow($btn: any, $dropdown: any): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface InlineStyle extends Apply<string> {}

  export interface Keys {
    ctrlKey(event: Event): boolean;
    isArrow(keyCode: number): boolean;
    isCharacter(keyCode: number): boolean;
    _init(): void;
    forceUndo(): void;
    isIME(): boolean;
    isBrowserAction(e: any): boolean;
    positionCaret(): boolean;
  }

  export interface Language {
    _init(): void;
    translate(str: string): string;
  }

  export interface LineHeight extends Apply<number> {
    _init(): void;
    refreshOnShow(): void;
  }

  export interface Link {
    _init(): void;
    allSelected(): Element[];
    applyStyle(className: string): object;
    get(): Element;
    insert(href: string, text: string, attributes?: { [key: string]: any }, defaultText?: string): object;
    remove(): object;
    showInsertPopup(): void;
    showLayer(type: 'url' | 'email' | 'phone'): boolean;
    refreshTab($btn: any, type: 'url' | 'email' | 'phone'): void;
    refreshChooseLink($btn: any): void;
    usePredefined(val: any, data: any): void;
    insertCallback(): void;
    update(): void;
    back(): void;
    imageLink(): void;
    getAllAnchorList(): HTMLElement | void;
    scrollToAnchor(href: HTMLElement): boolean;
    [key: string]: (...args: any[]) => any;
  }

  export type ListType = 'OL' | 'UL';

  export interface Lists {
    _init(): void;
    format(listType: ListType): object;
    refresh($btn: any, tag_name: any): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Markdown {
    _init(): void;
    isEnabled(): boolean;
    refresh(button: Element): void;
    toggle(): void;
    getMarkdown(): string | false;
    setMarkdown(markdown: string): true | null | false;
    [key: string]: (...args: any[]) => any;
  }

  export interface Markers {
    insert(): object;
    insertAtPoint(event: any): void;
    place(range: object, marker: boolean, id: string): object;
    remove(): object;
    split(): object;
  }

  export interface Modals {
    _init(): void;
    areVisible(modalInstance: Element): boolean;
    create(id: string, headTemplate: string, bodyTemplate: string): Element;
    get(id: string): Element;
    isVisible(id: string): boolean;
    show(id: string): void;
    hide(id: string, restoreSelection: boolean): void;
    resize(id: string): void;
  }

  /**
   * Shared "only one right-docked panel at a time" coordination module — a panel either fully
   * hands its element + visible-class over via register()/unregister(), or, if it manages its
   * own visibility (like the collaborative comment panel), participates via
   * registerCoexistence()/unregisterCoexistence() instead. Present on every editor instance
   * regardless of which plugins are enabled. See src/js/modules/ui/dock_panel.js.
   */
  export interface DockPanel {
    /** Registers a panel element under `id`; `visibleClass` is the class this module toggles to show/hide it. */
    register(id: string, el: Element, visibleClass: string): void;
    /** Unregisters a previously register()'d panel, hiding it first if still open. */
    unregister(id: string): void;
    /** Registers a panel that manages its own element/visibility but still wants coexistence coordination. */
    registerCoexistence(id: string, handlers: { isOpen: () => boolean; hide: () => void }): void;
    /** Unregisters a previously registerCoexistence()'d panel. */
    unregisterCoexistence(id: string): void;
    /** Shows a register()'d panel by id, hiding every other registered/coexisting panel first (fires the 'dockPanel.opening' event). */
    show(id: string): void;
    /** Hides a register()'d panel by id. */
    hide(id: string): void;
    /** Shows the panel if hidden, hides it if shown. */
    toggle(id: string): void;
    /** Whether a register()'d panel is currently visible. */
    isOpen(id: string): boolean;
    /** Mirrors the editor's height/heightMin/heightMax options onto a panel element as inline styles. */
    applyEditorHeight(panelEl: Element | null): void;
  }

  export interface Node {
    blockParent(node: Element): Element;
    clearAttributes(node: Element): Element;
    contents(node: Element): any[];
    deepestParent(node: Element, until?: Element, simpleEnter?: boolean): Element;
    hasClass(element: Element, className: string): boolean;
    hasFocus(node: Element): boolean;
    isBlock(node: Element): boolean;
    isElement(node: Element): boolean;
    isDeletable(node: Element): boolean;
    isEditable(node: Element): boolean;
    isEmpty(node: Element, ignoreMarkers?: boolean): boolean;
    isFirstSibling(node: Element, ignoreMarkers?: boolean): boolean;
    isLastSibling(node: Element, ignoreMarkers?: boolean): boolean;
    isList(node: Element, ignoreMarkers?: boolean): boolean;
    isLink: (node: Element) => boolean;
    isVoid(node: Element): boolean;
    rawAttributes(node: Element): object;
    attributes(node: Element): string;
    clearAttributes(node: Element): void;
    openTagString(node: Element): string;
    closeTagString(node: Element): string;
    filter(callback: any): object | any;
    [key: string]: (...args: any[]) => any;
  }

  export interface PaintFormatData {
    /** Inline tags, normalised to `strong`, `em`, `u`, `s`, `sub` and `sup`. */
    tags: string[];
    /** Inline style properties and their values, e.g. `{ 'font-size': '18px' }`. */
    styles: GenericObject<string>;
    /** Classes from the `inlineClasses` option. */
    classes: string[];
  }

  export interface PaintFormat {
    /** Replaces the selection's inline formatting with the copied one, as one undo step. A collapsed selection paints the word around the caret. Returns `false` when nothing was painted. */
    apply(): boolean;
    /** Copies the inline formatting at the caret (or the start of the selection) and returns it. */
    copy(): PaintFormatData;
    /** The formatting stored by the last `copy()`, or `null`. */
    getCopied(): PaintFormatData | null;
    /** Whether paint mode is on. */
    isActive(): boolean;
    /** Copies the formatting at the caret and turns paint mode on; the next click or drag in the content paints it. */
    start(): void;
    /** Turns paint mode off. The copied formatting is kept. */
    stop(): void;
    /** Whether continuous painting is on. */
    isContinuous(): boolean;
    /** Turns continuous painting on or off and updates the toolbar switch. */
    setContinuous(on: boolean): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface ParagraphFormat {
    apply(value: string): void;
    refreshOnShow($btn: any, $dropdown: any): void;
    refresh($btn: any): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface ParagraphStyle {
    _init: () => void;
    apply(val: string, paragraphStyles: any, paragraphMultipleStyles: any): void;
    refreshOnShow($btn: any, $dropdown: any): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Placeholder {
    _init(): boolean;
    hide(): void;
    isVisible(): void;
    refresh(): object;
    show(): void;
  }

  export interface Popups {
    _init(): void;
    create(id: string, templateProperties: { [key: string]: any }): any;
    get(id: string): any;
    hide(id: string): boolean;
    hideAll(except?: string[]): object;
    isVisible(id: string): boolean;
    onHide(id: string, callback: () => void): object;
    onRefresh(id: string, callback: () => void): object;
    refresh(id: string): object;
    setContainer(id: string, $container: any): void;
    show(id: string, leftOffset?: number, topOffset?: number, height?: number, applyLeftOffset?: boolean): boolean;
    onShow(id: string, callback: () => void): void;
    areVisible(new_instance?: any): any;
    setFileListHeight($popup: any): any;
    setPopupDimensions($popup: any, isDelete: any): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Position {
    _init(): void;
    getBoundingRect(): Element;
    refresh(): object;
    forSelection($el: any): void;
    addSticky($el: any): void;
    at(left: any, top: any, $el: any, obj_height: any): void;
  }

  export interface Refresh {
    undo: ($btn: any) => void;
    redo: ($btn: any) => void;
    outdent: ($btn: any) => boolean;
    indent: ($btn: any) => boolean;
    moreText: ($moreButton: any) => void;
    moreParagraph: ($moreButton: any) => void;
    moreMisc: ($moreButton: any) => void;
    moreRich: ($moreButton: any) => void;
  }

  export interface Shortcuts {
    _init(): void;
    get(cmd: any): string;
  }

  export interface Quote extends Apply<string> {}

  export interface Save {
    _init(): void;
    force(): void;
    save(html?: HTML): object;
    reset(): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface FroalaSelection {
    /**
     * Paints `range` as highlighted text using the CSS Custom Highlight API, without
     * modifying the DOM. The range is drawn by a matching `::highlight(name)` CSS rule.
     *
     * Calling it again with the same name replaces this editor's previous range for that
     * name. Multiple editor instances on one page share a single registration per name and
     * each contributes its own range, so one instance can never clear another's. Anything
     * still registered when the editor is destroyed is cleared automatically.
     *
     * Requires Chrome/Edge 105+, Safari 17.2+ or Firefox 140+ (same versions on mobile);
     * returns false and paints nothing on anything older.
     *
     * @param name Highlight name, matching a `::highlight(name)` rule in the loaded
     *   stylesheet. The names Froala ships are `FroalaEditor.SELECTION_HIGHLIGHT`
     *   ('fr-selection-highlight') and 'ai-chat-selection'.
     * @param range A live range inside this editor.
     * @returns Whether the range was registered.
     */
    addHighlight(name: string, range: Range): boolean;
    blocks(toggleList?: any, keepLi?: any): any[];
    clear(): void;
    element(skipCaptionNormalization?: boolean): HTMLElement;
    endElement(): Element;
    get(): string | object;
    /**
     * The range this editor currently has registered under `name`, or null. For callers
     * that need the highlighted region itself rather than the live Selection — which has
     * usually moved into a popup input by the time a highlight is showing.
     */
    highlightedRange(name: string): Range | null;
    inEditor(): boolean;
    info(element: Element): object;
    isCollapsed(): boolean;
    isFull(): boolean;
    ranges(index: number): Range | Range[];
    /**
     * Removes only this editor's own range from the `name` highlight, leaving other
     * instances' ranges intact. Safe to call when nothing is registered.
     *
     * @returns Whether a range was removed.
     */
    removeHighlight(name: string): boolean;
    restore(): boolean;
    save(): void;
    setAfter(node: Element, use_current_node?: any): boolean;
    setAtEnd(node: Element, deep?: any): boolean;
    setAtStart(node: Element, deep?: any): boolean;
    setBefore(node: Element, use_current_node?: any): boolean;
    text(): string;
    remove(): boolean;
    rangeElement(rangeContainer: any, offset: any) : any;
    [key: string]: (...args: any[]) => any;
  }

  export interface Size {
    _init(): boolean;
    refresh(): void;
    syncIframe(): void;
  }

  export interface Snapshot {
    equal(snapshot1: any, snapshot2: any): boolean;
    get(): any;
    restore(snapshot: any): object;
  }

  export interface SpellChecker {
    _init(): boolean;
    refresh($btn: Element): void;
    toggle(): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Table {
    _init(): boolean;
    insert(rows: number, columns: number): object;
    remove(): void;
    insertRow(position: number): void;
    deleteRow(): void;
    insertColumn(position: number): void;
    deleteColumn(): void;
    mergeCells(): void;
    splitCellVertically(): void;
    splitCellHorizontally(): void;
    addHeader(): void;
    addFooter(): void;
    removeHeader(): void;
    removeFooter(): void;
    setBackground(color: any): void;
    showInsertPopup(): void;
    showEditPopup(): void;
    showColorsPopup(): void;
    back(): void;
    verticalAlign(val: any): void;
    horizontalAlign(val: any): void;
    applyStyle(val: any, obj: any, multiple_styles: any, styles: any): void;
    selectedTable(): void;
    selectedCells(): void;
    customColor(): void;
    selectCells(firstCell: any, lastCell: any): void;
    showTableProperties(): void;
    hideTableProperties(): void;
    updateTableAlign(val: string): void;
    showCellPropertiesPopup(): void;
    updateSelectedColor(val: any): void;
    placeCursorInFirstCell(val: any): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Toolbar {
    _init(): boolean;
    enable(): void;
    disable(): void;
    hide(): boolean;
    show(): boolean;
    showInline(element: Element, force: boolean): void;
    setMoreToolbarsHeight(): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Tooltip {
    bind(element: Element, selector: string, displayAbove?: boolean): object;
    hide(): object;
    to(element: Element, displayAbove: boolean): object;
  }

  export interface Undo {
    canDo(): boolean;
    canRedo(): boolean;
    reset(): object;
    saveStep(snapshot?: any): void;
    _init(): void;
    run(): void;
    redo(): void;
    dropRedo(): void;
  }

  export interface Track_Changes {
    toggleTracking(): void;
    getPendingChanges(): object[];
    showChanges(): void;
    acceptAllChanges(): void;
    rejectAllChanges(): void;
    acceptSingleChange(): void;
    rejectSingleChange(): void;
    pushChange(changeId: any): void;
    insertChangeAt(index: number, changeId: number): void;
    popChange(): any;
    refresh($btn: any): void;
    replaceSpecialItem($item: any): void;
    removeSpecialItem($item: any): void;
    removedTable($table: any): void;
    addQuote($quote: any): void;
    removeQuote($quote: any, index: number): void;
    wrapInTracking(item: any): void;
    wrapInDelete(item: any): void;
    wrapLinkInTracking(item: any, changeIndex: any): void;
    pasteInEmptyEdior(clean_html: string): void;
    pasteInEdior(clean_html: string): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Video {
    _init(): void;
    align(alignType: AlignType): object;
    display(displayType: DisplayType): object;
    get(): any;
    insert(embeddedCode: string): object;
    remove(): object;
    setSize(width: string, height: string): object;
    showInsertPopup(): void;
    showLayer(name: any): void;
    refreshByURLButton($btn: any): void;
    refreshEmbedButton($btn: any): void;
    refreshUploadButton($btn: any): void;
    upload(videos: any): void;
    insertByURL(url: string): void;
    insertEmbed(html: string): void;
    refreshAlign($btn: any): boolean;
    refreshAlignOnShow($btn: any, $dropdown: any): void;
    refreshDisplayOnShow($btn: any, $dropdown: any): void;
    hideProgressBar(dismiss: any): void;
    showSizePopup(): void;
    replace(): void;
    back(): void;
    showProgressBar(no_message: any): void;
    _editVideo($video: any): void;
    setAutoplay(): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Word_paste {
    _init(): void;
    clean(keep_formatting: any): void;
    _wordClean(html: string, rtf: any): string;
  }

  export interface Trim_video {
    _init(): void;
    trimVideo(file: any, index: any, file_list: any[]): void;
  }

  export interface Special_characters {
    setSpecialCharacterCategory(categoryId: any): void;
    showSpecialCharsPopup(): void;
    back(): void;
    [key: string]: (...args: any[]) => any;
  }

  export interface Icon {
    create(command: any): any;
    getTemplate(command: any): any;
    getFileIcon(command: any): any;
  }

  export interface Accessibility {
    _init(): void;
    registerPopup: (id: any) => void;
    registerToolbar: (table: any) => void;
    focusToolbarElement: (element: any, preventScroll?: boolean) => void;
    focusToolbar: (table: any, last: any) => boolean;
    focusContent: (content: any, backward: any) => boolean;
    focusPopup: (popup: any) => void;
    focusModal: ($modal: any) => void;
    focusEditor: () => void;
    focusPopupButton: ($popup: any) => void;
    focusModalButton: ($modal: any) => void;
    hasFocus: () => boolean;
    exec: (e: any, $tb: any) => boolean;
    saveSelection: () => void;
    restoreSelection: () => void;
  }

  export interface ExportToWord{
    export(): void
  }

  export interface Page_Break{
    _init(): boolean;
    insert(element?: HTMLElement): boolean | void;
    remove(): void;
  }

  export interface linkToAnchor{
    _init(): boolean;
    insert(): void;
    update(link: HTMLElement): void;
    remove(link: HTMLElement): void;
    showPopup(): void;
    closeAnchorInsert(): void;
    focusOnAnchor(anchor: HTMLElement): boolean | void;
  }

  export interface ImportfromWord {
    _init(): void;
    import(file: object): void;
  }

  export interface CodeSnippet {
    _init(): void;
    insert(code: string, language: string, replaceEl?: HTMLElement): void;
    update($codeBlock: any, code: string, language: string): void;
    show(isEdit?: boolean): void;
  }

  export interface AiAssist {
    _init(): void;
    showPromptPopup(): void;
    /**
     * Sends a prompt (and optional context) to the configured AI backend — either the custom
     * aiAssistRequest handler or the aiAssistEndpoint fetch — and resolves the full answer.
     * Shared by the prompt popup and other AI features (AIImproveWriting, AI Chat) so
     * request/response mechanics live in one place.
     */
    requestAnswer(params: {
      prompt: string;
      question?: string;
      context?: string;
      sessionId?: string;
      questionOrderNumber?: number;
      autoComplete?: boolean;
      /** Flags a "Try again" replay of a prior question/context so a caching backend returns a fresh answer. */
      regenerate?: boolean;
      /** Requested web-search grounding. Stripped before the request is sent when `model` names an `aiChatModels` entry declaring `webSearch: false`. */
      webSearchEnabled?: boolean;
      model?: string;
      /** Requested extended reasoning. Stripped before the request is sent when `model` names an `aiChatModels` entry declaring `reasoning: false`. */
      reasoningEnabled?: boolean;
      files?: AiChatFile[];
      referenceUrls?: string[];
    }, signal: AbortSignal): Promise<{ answer: string; session_id?: string; webSearchUsed?: boolean }>;
    /**
     * Streaming counterpart of requestAnswer — forwards incremental text chunks to `onChunk` as
     * they arrive. Additive sibling; does not change requestAnswer's own signature or behavior.
     */
    requestAnswerStream(params: {
      prompt: string;
      question?: string;
      context?: string;
      sessionId?: string;
      questionOrderNumber?: number;
      /** Requested web-search grounding. Stripped before the request is sent when `model` names an `aiChatModels` entry declaring `webSearch: false`. */
      webSearchEnabled?: boolean;
      model?: string;
      /** Requested extended reasoning. Stripped before the request is sent when `model` names an `aiChatModels` entry declaring `reasoning: false`. */
      reasoningEnabled?: boolean;
      files?: AiChatFile[];
      referenceUrls?: string[];
    }, onChunk: (chunk: string) => void, signal: AbortSignal): Promise<{ answer: string }>;
  }

  export interface AiImproveWriting {
    /** True while a standalone (non-collaborative) review session is open. */
    hasActiveSession(): boolean;
    /** True while an AI request for Improve Writing is in flight. */
    isInFlight(): boolean;
    /** True while the collaboration-aware review popup (aiAssist.collabReview) is open. */
    hasActiveCollabReview(): boolean;
    /** Entry point: sends the current selection to the AI and opens the appropriate review UI. */
    start(): void;
    /** Accepts every pending hunk in the active standalone review session. */
    acceptAllSession(): void;
    /** Rejects every pending hunk in the active standalone review session. */
    rejectAllSession(): void;
    /**
     * Applies an externally-sourced rewrite (e.g. from AI Chat's "Apply to document") using the
     * same word-diff/review flow as Improve Writing itself, for a caller whose own UI already
     * served as the confirmation step. Applies immediately when collaborating instead of opening
     * the collab-safe review popup (no effect on the non-collaborating branch). Returns false
     * (no-op) when busy (an active session/collab review/in-flight request) or when `range`'s
     * text no longer matches `originalText`.
     */
    applyExternalRewriteDirect(range: Range, originalText: string, answer: string): boolean;
  }

  export interface FilerobotOptions {
    theme: any;
    annotationsCommon: any;
    Text: any;
    Rotate: any;
    tabsIds: string[];
    defaultTabId: string;
    defaultToolId: string;
    savingPixelRatio: number;
    previewPixelRatio: number;
    closeAfterSave: boolean;
    defaultSavedImageType: string;
    [key: string]: any;
  }

  export interface FilerobotImageObject {
    fullName: string;
    name: string;
    extension: string;
    mimeType: string;
    height: number;
    width: number;
    [key: string]: any;
  }

  type AiAssistOption = {
    title: string;
    prompt: string;
  }

  // AI Chat

  export type AiChatModel = {
    /** Identifier matched against aiChatDefaultModel and sent as the `model` request param. */
    modelName: string;
    /** Human-readable label shown in the dropdown/button; falls back to modelName when omitted. */
    displayName?: string;
    description?: string;
    /**
     * Whether this model can ground answers with a web search.
     *
     * Tri-state, and the distinction matters: `false` gates the composer's web
     * search toggle (it renders disabled, cannot be activated, is forced off
     * when this model is selected, and `webSearchEnabled` is stripped from its
     * requests), while *omitting* the property leaves the toggle exactly as it
     * behaves today. Only an explicit `false` gates anything, so catalogues
     * written before these flags existed are unaffected.
     */
    webSearch?: boolean;
    /** Whether this model supports extended reasoning. Tri-state with the same meaning as `webSearch` — only an explicit `false` gates the reasoning toggle. */
    reasoning?: boolean;
  }

  /** A "files" entry accepted by requestAnswer/requestAnswerStream and the aiAssistRequest/aiAssistEndpoint payload. PDF/image entries carry base64; TXT/MD/DOCX entries carry textContent instead. */
  export type AiChatFile =
    | { name: string; mimeType: string; base64: string }
    | { name: string; mimeType: string; textContent: string };

  /** Input accepted by AiChatAssistant.addContextSource(). 'selection' is never manually added — it appears automatically whenever the editor has an active selection. */
  export type AiChatContextSourceInput = {
    type: 'document' | 'file' | 'url';
    /** Required when type is 'file'. */
    file?: File;
    /** Required when type is 'url'. */
    url?: string;
  }

  /** A context source chip descriptor, as returned by addContextSource() / read via getActiveSources() internally. */
  export type AiChatContextSource = {
    id: string;
    type: 'document' | 'selection' | 'file' | 'url';
    label: string;
    status: 'ready' | 'pending' | 'rejected' | 'unsupported-pending';
    removable: boolean;
    extension?: string;
    fileType?: string;
    mimeType?: string;
    base64?: string;
    textContent?: string;
    url?: string;
    file?: File;
    errorMessage?: string | null;
  }

  /** A single conversation turn as returned by AiChatAssistant.getChatHistory(), oldest first. */
  export type AiChatHistoryRecord = {
    id: string;
    role: 'user' | 'assistant';
    text: string;
    createdAt: number | null;
    contextText: string;
    contextKind: 'document' | 'selection' | null;
    webSearchUsed: boolean;
    applied: boolean;
    error: boolean;
    streaming: boolean;
  }

  export interface AiChatAssistant {
    /**
     * Opens the AI Chat panel if closed, closes it if open — the only public panel control.
     * Hides the collaborative comment panel (or vice versa); only one right-docked panel is
     * ever visible at a time. Silently no-ops when aiSupplementalTermsAccepted is false.
     */
    togglePanel(): void;
    /** Whether the AI Chat panel is currently open. */
    isPanelOpen(): boolean;
    /** Whether the conversation transcript has at least one message. */
    hasActiveConversation(): boolean;
    /** Sends a free-form prompt using the currently active context sources and web-search/model/reasoning toggle state. */
    sendMessage(text: string): void;
    /** Adds a context source. 'file' resolves asynchronously (FileReader); 'document' and 'url' resolve synchronously. */
    addContextSource(source: AiChatContextSourceInput): AiChatContextSource | Promise<AiChatContextSource>;
    /** Removes a previously-added context source by id. Removing 'document' turns the "Current Document" toggle off; 'selection' is a no-op (automatic, not user-removable). */
    removeContextSource(id: string): void;
    /** Applies the given chat message's response text back into the document, reusing AiImproveWriting's diff/apply flow. */
    applyToEditor(messageId: string): void;
    /** The full conversation so far, oldest turn first, as plain serializable records. */
    getChatHistory(): AiChatHistoryRecord[];
  }

  export interface CollabVersionRecord {
    id: string;
    title: string | null;
    description?: string | null;
    content: string;
    authorId: string;
    authorName: string;
    timestamp: number;
  }

  export interface CollabConfig {
    user: {
      /** Unique user identifier. Auto-generated if null. */
      id: string | null;
      /** Display name shown in presence bar and comment/suggestion cards. */
      name: string;
      /** Starting role: 'editor' | 'suggester' | 'viewer'. */
      role: 'editor' | 'suggester' | 'viewer';
    };
    /** docId/document identifier shared by all collaborators. Used as the Yjs room name. */
    docId: string;
    /** Users available for @mention inside comments. */
    mentionableUsers: Array<{ id: string; name: string }>;
    /** Base collection URL for comments (GET list / POST create). PATCH and DELETE use `<commentsUrl>/<id>`. */
    commentsUrl: string | null;
    /** Base collection URL for suggestions (GET list / POST create). PATCH and DELETE use `<suggestionsUrl>/<id>`. */
    suggestionsUrl: string | null;
    /** Real-time WebSocket configuration. Omit `syncUrl` or set it to null for async mode. */
    realTime: {
      /** WebSocket server URL. When null the plugin falls back to async (offline-first) mode. */
      syncUrl: string | null;
      /** Milliseconds before reconnect attempt after a disconnect. Default: 2000. */
      reconnectDelay: number;
    };
    /** Side panel (suggestions/comments) configuration. */
    panel: {
      /** State the panel starts in, applied before its first paint so there is no flash or layout shift. Default: 'expanded'. */
      defaultState: CollabPanelState;
    };
    /** Version control (snapshot) configuration. */
    versionControl: {
      /** When true, automatically saves a snapshot on the configured interval. */
      autoSaveEnabled: boolean;
      /** Milliseconds between auto-save snapshots. Default: 60000. */
      autoSaveInterval: number;
      /** Base collection URL for versions (GET list / POST create). PATCH and DELETE use `<url>/<id>`. */
      url: string | null;
    };
  }

  /** The collaborative side panel's state: the full panel, the author strip, or not shown at all. */
  export type CollabPanelState = 'expanded' | 'collapsed' | 'hidden';

  export interface Collaborative {
    _init(): void;
    /** Switch collaboration mode: 'editing' | 'suggesting' | 'viewing'. */
    setMode(mode: 'editing' | 'suggesting' | 'viewing'): void;
    /** Return the currently active collaboration mode. */
    getMode(): 'editing' | 'suggesting' | 'viewing';
    /** Anchor a new comment to the current editor selection. */
    addComment(text: string): void;
    /** Expand (true) or collapse (false) the suggestions/comments side panel. Omit to toggle. */
    updatePanelState(expand?: boolean): void;
    /** The side panel's current state. */
    getPanelState(): CollabPanelState;
    /** Put the side panel into one of its three states. Treated as a local user action, so the state survives peer updates, syncs and mode changes. */
    setPanelState(state: CollabPanelState): void;
    /** Toggle the side panel between Open and Resolved views. */
    switchPanelType(): void;
    /** Re-fetch comments and suggestions from the backend and write them into the Yjs maps. */
    syncCollabData(): Promise<void>;
    /** Create a named version snapshot. */
    saveVersion(title: string | null, description?: string | null): Promise<CollabVersionRecord>;
    /** Return a snapshot copy of the in-memory version list, newest first. */
    listVersions(): CollabVersionRecord[];
    /** Replace editor content with the specified version snapshot. */
    restoreVersion(id: string): Promise<void>;
    /** Permanently delete the specified version snapshot. */
    deleteVersion(id: string): Promise<void>;
    /** Update the display title of a version snapshot. */
    renameVersion(id: string, title: string): Promise<void>;
    /** Reset the auto-save countdown timer. */
    autoSaveReset(): void;
    /** Force-refresh the version list from the backend. */
    checkForUpdates(): Promise<CollabVersionRecord[]>;
    /** Whether the collaborative side panel is currently visible — used by editor.dockPanel to keep only one right-docked panel (this one or the AI Chat panel) visible at a time. */
    isPanelOpen(): boolean;
    /** Hides the collaborative side panel so another right-docked panel (the AI Chat panel) can take its place. */
    hidePanelForCoexistence(): void;
  }


  // ---- Accessibility checker ----

  /** WCAG conformance level. */
  export type A11yLevel = 'A' | 'AA' | 'AAA';

  export type A11ySeverity = 'error' | 'warning';

  /** What a rule's test, check and repair are given. */
  export interface A11yContext {
    /** The editable element being checked. */
    root: HTMLElement;
    /** The rule's options: its own defaults with the accessibilityCheckerRules entry on top. */
    options: GenericObject<any>;
    /** The conformance level in force. */
    level: A11yLevel;
    /** The window the content lives in: an iframe editor's content window, otherwise the page's. Read styles through it. */
    win: Window;
    /** The editor's language lookup, with {name} placeholders in the text filled from values. Use it for the text of a finding or a repair. */
    translate: (text: string, values?: GenericObject<string | number>) => string;
    editor: FroalaEditor;
  }

  /** What a whole-document rule's check returns for each element it reports. */
  export interface A11yFinding {
    element: Element;
    /** Replaces the rule's message for this finding. */
    message?: string;
    /** True when the result cannot be settled automatically and a person has to look. */
    needsReview?: boolean;
  }

  /** One finding from a scan. */
  export interface A11yIssue {
    /** Unique within a scan, for example 'I2:3'. */
    id: string;
    /** The rule's id. */
    rule: string;
    level: A11yLevel;
    severity: A11ySeverity;
    title: string;
    message: string;
    /** The element the finding is about. */
    element: Element;
    /** The element's HTML, for hosts that log findings on a server. */
    contentID: string;
    /** The "Learn more" link, from accessibilityCheckerHelpUrl or the rule. */
    help: string | undefined;
    /** True when a person has to check the result: shown as "Needs review", not as an error or warning. */
    needsReview: boolean;
    /** Whether the rule has a repair the popup can apply. */
    repairable: boolean;
  }

  export interface A11yRepairChoice {
    value: string | number;
    text: string;
  }

  /** How a rule's finding can be fixed from the popup. */
  export interface A11yRepair {
    /** The control the popup shows: a text field, a select, a checkbox, or nothing but a sentence and a button. */
    control: 'text' | 'select' | 'checkbox' | 'none';
    /** The control's visible label. */
    label?: string | ((element: Element, context: A11yContext) => string);
    /** For 'none': the sentence shown instead of a control. */
    note?: string | ((element: Element, context: A11yContext) => string);
    /** Help shown under a text field. A function is called again as the person types, with the text so far. */
    hint?: string | ((element: Element, context: A11yContext, typed?: string) => string);
    /** The label of the Fix button. Default 'Fix'. */
    button?: string;
    /** For 'text': adds a "Mark as decorative" checkbox, and apply is given true when it is ticked. Left out when accessibilityCheckerAllowDecorativeImages is false. */
    decorative?: boolean;
    /** For 'select': the options. */
    choices?: A11yRepairChoice[] | ((element: Element, context: A11yContext) => A11yRepairChoice[]);
    /** The control's starting value. */
    initial?: (element: Element, context: A11yContext) => string | number | boolean | null | undefined;
    /**
     * Changes the element. The value is the text entered, the choice's own value, a boolean for a checkbox or the
     * decorative tick, or undefined for 'none'. Return false to reject the value: the content must then be unchanged.
     * Undo steps before and after and the new scan are done for you.
     */
    apply: (element: Element, value: any, context: A11yContext) => false | void | any;
    /** The reason shown when apply rejects a value. */
    invalid?: string | ((element: Element, value: any, context: A11yContext) => string);
  }

  /**
   * An accessibility rule. It is either per element (selector and test) or whole-document (check).
   */
  export interface A11yRule {
    /** Unique. Prefix your own. */
    id: string;
    /** The plain-language explanation shown in the popup. */
    message: string;
    /** Shown instead of the message when accessibilityCheckerAllowDecorativeImages is false. A message given for the rule in accessibilityCheckerRules replaces both. */
    messageWithoutDecorative?: string;
    /** Default 'A'. A rule runs when its level is at or below accessibilityCheckerLevel. */
    level?: A11yLevel;
    /** Default 'error'. Needs-review is a result of a rule, not a severity. */
    severity?: A11ySeverity;
    /** The popup heading. Default: the id. */
    title?: string;
    /** A link to the technique. */
    help?: string;
    tags?: string[];
    /** Default true. */
    enabled?: boolean;
    /** The rule's defaults for context.options. */
    options?: GenericObject<any>;
    /** With test: the elements to test. */
    selector?: string;
    /** Returns true when the element passes, false when it fails, or 'review' when a person has to look. */
    test?: (element: Element, context: A11yContext) => boolean | 'review';
    /** Instead of selector and test: returns every element that fails. */
    check?: (context: A11yContext) => A11yFinding[];
    /** How the finding can be fixed from the popup. Without it the popup says there is no automatic fix. */
    repair?: A11yRepair;
  }

  /** An accessibilityCheckerRules entry: a whole rule, or the keys to change on a rule that exists. */
  export type A11yRuleEntry = Partial<A11yRule> & { id: string };

  /** A rule as listed by editor.accessibilityChecker.rules(). */
  export interface A11yRuleInfo {
    id: string;
    level: A11yLevel;
    severity: A11ySeverity;
    title: string;
    tags: string[];
    /** False when the rule is switched off or above the conformance level. */
    enabled: boolean;
    repairable: boolean;
  }

  export interface AccessibilityChecker {
    _init(): void;
    /** Scans the content and returns the findings, without opening anything. */
    check(): A11yIssue[];
    /** The findings of the last scan, without those ignored. */
    getIssues(): A11yIssue[];
    /** The rules in force for this editor. */
    rules(): A11yRuleInfo[];
    /** Adds a rule to this editor, replacing one with the same id. Returns false when the rule is not complete. */
    addRule(rule: A11yRule): boolean;
    /** Removes a rule from this editor. Returns whether one was removed. */
    removeRule(id: string): boolean;
    /** Whether the last scan stopped at accessibilityCheckerMaxIssues, so the list is not complete. */
    isCapped(): boolean;
    /** Whether the content has changed since the last scan. */
    isStale(): boolean;
    /** Opens the popup and scans. */
    showPopup(): void;
    hidePopup(): void;
    /** Scans again and refreshes the popup. Returns the findings. */
    rescan(): A11yIssue[];
    next(): void;
    previous(): void;
    /** Shows the finding at an index of getIssues(). Returns false when the popup is closed or the index is out of range. */
    goTo(index: number): boolean;
    /** Ignores the finding shown, for this session. Returns false when there is none. */
    ignore(): boolean;
    /**
     * Applies the repair of the finding shown. Without a value it uses what is entered in the popup. Returns true when
     * the content was fixed, and false when the popup is closed, the finding has no repair, a handler cancelled it, or
     * the value was rejected.
     */
    repair(value?: any): boolean;
  }

}
