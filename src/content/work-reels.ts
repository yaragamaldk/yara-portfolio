/**
 * /work program monitor: the "footage" each clip plays. The monitor pans slowly down these
 * desktop screens, stacked top to bottom like frames on a film strip (a single tall capture
 * pans as one page). Paths are relative to /public/case-studies. A project without a reel
 * falls back to its device image.
 */
export const workReels: Partial<Record<string, readonly string[]>> = {
  subrate: ["subrate/listen-all-mentions-real-frame.webp", "subrate/insights-brand-health.webp", "subrate/campaigns-task-overview.webp", "subrate/ai-agents-create-rule.webp"],
  "government-platform": ["government-platform/home.webp", "government-platform/map.webp", "government-platform/roles.webp"],
  sharedrobe: ["sharedrobe/dash.webp", "sharedrobe/s1.webp", "sharedrobe/s2.webp", "sharedrobe/s3.webp"],
  projecx: ["projecx/home.webp", "projecx/cases.webp", "projecx/docs.webp"],
  "miran-hills": ["miran-hills/projects.webp", "miran-hills/villas.webp", "miran-hills/z1.webp", "miran-hills/z2.webp"],
  "mr-home": ["mr-home/home.webp", "mr-home/p1.webp", "mr-home/about.webp", "mr-home/cta.webp"],
  layered: ["layered/menu.webp", "layered/a_overview.webp", "layered/cart.webp", "layered/confirm.webp"],
  "polo-avenue": ["polo-avenue/pa_home_full.webp"],
  dinova: ["dinova/dn_home.webp", "dinova/dn_c1.webp", "dinova/dn_curations.webp", "dinova/dn_c2.webp"],
  amlakone: ["amlakone/home.webp", "amlakone/p_list.webp", "amlakone/p_np.webp"],
  "hse-solar": ["hse-solar/hse_home.webp", "hse-solar/hse_products.webp", "hse-solar/hse_seghome.webp", "hse-solar/hse_type.webp"],
  "nile-fresh": ["nile-fresh/nf_home.webp", "nile-fresh/nf_why.webp", "nile-fresh/nf_steps.webp", "nile-fresh/nf_products.webp", "nile-fresh/nf_contact.webp"],
  petzania: ["petzania/pz_home.webp", "petzania/pz_illos.webp", "petzania/pz_comp.webp"],
  doro: ["doro/do_home.webp", "doro/do_blends.webp", "doro/do_product.webp"],
  esproses: ["esproses/es_feed.webp", "esproses/es_cart.webp", "esproses/es_checkout.webp"],
  jet: ["jet/ja_home.webp", "jet/ja_coupon.webp", "jet/ja_footer.webp"],
  kidzonet: ["kidzonet/kz_home.webp", "kidzonet/kz_steps.webp"],
  qaws: ["qaws/qw_desk.webp", "qaws/qw_w_dir.webp", "qaws/qw_comps.webp"],
};
