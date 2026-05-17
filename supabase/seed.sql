-- seed.sql — seed Phase 1 content into a freshly-migrated Supabase project.
-- Run with: supabase db reset (or psql -f).
-- Article bodies here are structural placeholders. Real Haitian Creole
-- religious content must be reviewed by a qualified scholar before publication.

-- Categories ------------------------------------------------------------------
insert into categories (slug, title_ht, description_ht, icon, sort_order) values
  ('kisa-izlam-ye',       'Kisa Izlam ye?',                'Yon entwodiksyon senp ak klè.',                'Sparkles',    1),
  ('kiyes-allah-ye',      'Kiyès Allah ye?',               'Kreyatè a, sèl Bondye a.',                     'Sun',         2),
  ('poukisa-nou-egziste', 'Poukisa nou egziste?',          'Sans lavi a, selon Izlam.',                    'Compass',     3),
  ('tawhid',              'Ki sa ki Tawhid?',              'Inite Bondye — kè a nan lafwa a.',             'CircleDot',   4),
  ('pwofet-muhammad',     'Kiyès Pwofèt Muhammad ﷺ ye?',  'Lavi l, mesaj li, karaktè li.',                'BookOpen',    5),
  ('koran-an',            'Koran an',                      'Liv Bondye voye bay limanite.',                'Book',        6),
  ('apre-lanmo',          'Apre lanmò',                    'Sa Izlam di sou lavi etènèl.',                 'Moon',        7),
  ('jezi-nan-izlam',      'Jezi nan Izlam',                'Yon pwofèt nou renmen anpil.',                 'Heart',       8),
  ('danje-vodou',         'Danje Vodou',                   'Yon konvèsasyon respektye sou laverite.',      'ShieldAlert', 9),
  ('ere-sou-izlam',       'Erè sou Izlam',                 'Klarifikasyon ak verite.',                     'CircleHelp', 10),
  ('hijab',               'Hijab nan Izlam',               'Sa li ye, sa li pa ye.',                       'Flower',     11),
  ('dwa-fanm',            'Dwa fanm nan Izlam',            'Diyite, respè, ak lajistis.',                  'Scale',      12)
on conflict (slug) do nothing;

-- Articles (placeholders — review before publishing) -------------------------
insert into articles (slug, category_id, title_ht, excerpt_ht, body_ht, reading_time_min, status, published_at)
select
  c.slug,
  c.id,
  c.title_ht,
  c.description_ht,
  format(
    e'> %s\n\n## Entwodiksyon\n\n{/* TODO(copy): seed article body — needs review by Haitian Creole Islamic scholar */}\nAtik sa a se yon esquisse pou kòmanse reflechi sou %s.\n\n## Konklizyon\n\nNou espere atik sa a ouvri yon ti pòt — pa yon pwosesyon.\n',
    c.description_ht, c.title_ht
  ),
  5,
  'published',
  now()
from categories c
on conflict (slug) do nothing;

-- Learning paths -------------------------------------------------------------
insert into learning_paths (slug, title_ht, description_ht, audience, sort_order) values
  ('chemen-debitan', 'Chemen Debitan',              'Yon premye chemen kalm pou moun ki tande pawòl la pou premye fwa.',  'Debitan',         1),
  ('chemen-kretyen', 'Chemen pou Vizitè Kretyen',   'Pou Kretyen ki kirye — kòmanse pa pwen yo komen.',                   'Kretyen',         2),
  ('chemen-reve',    'Chemen pou Nouvo Mizilman',   'Premye pa apre Shahada — sa pou aprann ak pasyans.',                 'Nouvo Mizilman',  3)
on conflict (slug) do nothing;

-- Lessons (path → article, ordered) ------------------------------------------
do $$
declare
  pdebi  uuid := (select id from learning_paths where slug = 'chemen-debitan');
  pkret  uuid := (select id from learning_paths where slug = 'chemen-kretyen');
  preve  uuid := (select id from learning_paths where slug = 'chemen-reve');
begin
  -- Debitan: 1-6
  insert into lessons (path_id, article_id, sort_order)
  select pdebi, a.id, row_number() over (order by ord)
  from (values
    ('kisa-izlam-ye', 1), ('kiyes-allah-ye', 2), ('poukisa-nou-egziste', 3),
    ('tawhid', 4), ('pwofet-muhammad', 5), ('koran-an', 6)
  ) as t(slug, ord)
  join articles a on a.slug = t.slug
  on conflict do nothing;

  -- Kretyen: jezi → muhammad → allah → tawhid → koran
  insert into lessons (path_id, article_id, sort_order)
  select pkret, a.id, row_number() over (order by ord)
  from (values
    ('jezi-nan-izlam', 1), ('pwofet-muhammad', 2), ('kiyes-allah-ye', 3),
    ('tawhid', 4), ('koran-an', 5)
  ) as t(slug, ord)
  join articles a on a.slug = t.slug
  on conflict do nothing;

  -- Reve
  insert into lessons (path_id, article_id, sort_order)
  select preve, a.id, row_number() over (order by ord)
  from (values
    ('danje-vodou', 1), ('tawhid', 2), ('koran-an', 3), ('pwofet-muhammad', 4)
  ) as t(slug, ord)
  join articles a on a.slug = t.slug
  on conflict do nothing;
end $$;

-- FAQ items ------------------------------------------------------------------
insert into faq_items (question_ht, answer_ht, category_id, sort_order, is_featured) values
  ('Èske Mizilman adore Pwofèt Muhammad ﷺ?',
   'Non. Mizilman adore sèlman Allah. Pwofèt Muhammad ﷺ se yon mesaje — yon moun Bondye chwazi pou pote mesaj la. Nou respekte l, men nou pa adore l.',
   (select id from categories where slug='pwofet-muhammad'), 1, true),
  ('Èske Izlam kont Jezi?',
   'Pa ditou. Mizilman renmen Jezi (Issa ﷺ) anpil. Nou kwè li te yon gwo pwofèt, ne nan yon vyèj (Mari), e li te fè mirak. Diferans la se sou ki sa li ye — Izlam di li se yon pwofèt, pa Bondye.',
   (select id from categories where slug='jezi-nan-izlam'), 2, true),
  ('Èske fanm oblije mete hijab?',
   'Hijab se yon kòmandman nan Izlam pou fanm Mizilman. Men, lafwa kòmanse nan kè a. Pèsonn pa ka fòse yon moun. Anpil fanm chwazi mete l ak fyète kòm yon ekspresyon lafwa yo.',
   (select id from categories where slug='hijab'), 3, true),
  ('Èske Vodou ak Izlam menm bagay?',
   'Non. Yo trè diferan. Vodou gen plizyè lwa ak espri. Izlam ansenye gen yon sèl Bondye, Allah, ki pa gen patnè. Nou pa jije moun ki pratike Vodou — nou jis envite yo dekouvri yon lòt chemen.',
   (select id from categories where slug='danje-vodou'), 4, true),
  ('Èske Mizilman kwè nan Bib la?',
   'Mizilman kwè Bondye te voye liv anvan Koran an — Tora a, Zabour la, Enjil la. Men nou kwè mesaj orijinal yo te chanje ak tan. Koran an se dènye revelasyon an.',
   (select id from categories where slug='koran-an'), 5, false),
  ('Èske Izlam vyolan?',
   'Non. Pawòl "Izlam" vle di "lapè" e "soumisyon ak Bondye". Aksyon kèk moun pa reprezante relijyon an. Koran an di: "Pa gen okenn fòs nan relijyon" (2:256).',
   (select id from categories where slug='ere-sou-izlam'), 6, true),
  ('Kijan yon moun vin Mizilman?',
   'Yon sèl deklarasyon ki rele Shahada: "Mwen temwaye gen yon sèl Bondye, Allah, e Muhammad ﷺ se mesaje l." Sa a se kòmansman an. Tout rès la se aprantisaj.',
   (select id from categories where slug='kisa-izlam-ye'), 7, true),
  ('Èske Mizilman gen menm Bondye ak Kretyen ak Jwif?',
   'Wi. "Allah" se tradiksyon arab pou "Bondye" — menm pawòl Kretyen Arab itilize lè yo lapriyè. Nou tout adore Bondye Abraram nan.',
   (select id from categories where slug='kiyes-allah-ye'), 8, false),
  ('Kisa lapriyè a ye nan Izlam?',
   'Mizilman fè salat senk fwa pa jou. Se yon kontak dirèk ak Allah, san entèmedyè. Li gen mouvman ak pawòl espesifik, men kè a se sa ki konte plis.',
   (select id from categories where slug='kisa-izlam-ye'), 9, false),
  ('Èske Izlam aksepte Ayisyen?',
   'Wi, san kondisyon. Izlam pa gen nasyon. Pwofèt la ﷺ te di: "Yon Arab pa siperyè a yon non-Arab, sof nan krent Bondye." Tout moun egal devan Allah.',
   (select id from categories where slug='kisa-izlam-ye'), 10, true)
on conflict do nothing;
