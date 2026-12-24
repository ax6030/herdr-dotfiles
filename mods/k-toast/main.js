// The shipped toast, with one change: a notification about an agent is titled
// with what that agent is working on, and a finished one stands out. Click to
// run its action (e.g. go to the agent) and dismiss it.

import { View, div, image } from "gpui-kit";
import { v_flex, h_flex } from "gpui-base";
import { props, closeOverlay, run, theme, agents, panes, spaces, shared } from "herdr";
import { findAgent, workName } from "./name.js";

const DOT = { error: "blocked", warning: "working", success: "done", info: "accent" };

export default class Toast extends View {
  // Resolved once per notification: looking at a done agent turns it idle and
  // may retitle it, and the toast shouldn't change while it's up.
  about(p) {
    const key = JSON.stringify([p.title, p.body, p.action]);
    if (this.found?.key === key) return this.found;
    const list = agents();
    const agent = findAgent(p.action, list);
    if (!agent) return null;
    const name = workName(agent, { agents: list, panes: panes(), spaces: spaces(), rows: shared("k-agents.rows") });
    if (!name) return null;
    const done = agent.status === "done" || (p.title ?? "").endsWith("finished");
    this.found = { key, name, done, detail: [p.title, agent.space_name].filter(Boolean).join(" · ") };
    return this.found;
  }

  render(cx) {
    const t = theme();
    const p = props() ?? {};
    const login = /^([a-z0-9][a-z0-9_.-]{0,31}) needs login; run hc machine login \1$/.exec(p.body ?? "");
    const command = login ? `hc machine login ${login[1]}` : null;
    const about = login ? null : this.about(p);
    const done = Boolean(about?.done);
    const title = about ? about.name : p.title ?? "";
    const body = about ? about.detail : p.body;
    const text = (value) => p.fitHeight
      ? div().child(value)
      : div().truncate().child(typeof value === "string" ? value.split("\n", 1)[0] : value);
    return h_flex()
      .id("toast")
      .when(p.fitHeight, (el) => el.w_full().min_h(70).flex_none().py(12))
      .when(!p.fitHeight, (el) => el.size_full())
      .px(18)
      .gap(12)
      .items_center()
      .bg(t.popover)
      .cursor_pointer()
      .hover((s) => s.bg(t.hover))
      .when(done, (el) => el.relative()
        .child(div().absolute().inset_0().bg(`${t.done.slice(0, 7)}26`))
        .child(div().absolute().left_0().top_0().h_full().w(5).bg(t.done)))
      .on_click(() => {
        if (p.action?.name) run(p.action.name, p.action.args ?? {});
        closeOverlay(p.overlay);
      })
      .child(p.icon ? image(p.icon).w(18).h(18).flex_none() : div().size(done ? 12 : 8).rounded(done ? 6 : 4).flex_none().bg(done ? t.done : t[DOT[p.level] ?? "accent"]))
      .child(
        v_flex()
          .flex_1()
          .overflow_hidden()
          .child(text(login ? `${login[1]} needs a login: run` : title).font_semibold().text_size(13).text_color(t.foreground))
          .when(!login && Boolean(body), (el) => el.child(text(body).text_size(12).text_color(done ? t.foreground : t.muted)))
          .when(Boolean(login), (el) => el.child(h_flex().gap(8).items_center()
            .child(div().flex_1().min_w(0).truncate().tooltip(command).text_size(12).text_color(t.muted).child(command))
            .child(div().id("toast-login-copy").flex_none().px(6).py(3).rounded(4).bg(t.raised)
              .text_size(12).text_color(t.foreground).cursor_pointer().hover(s => s.bg(t.hover))
              .on_click((_e, cx) => { cx.stop_propagation(); cx.write_to_clipboard(command); this.copied = true; cx.notify(); })
              .child(this.copied ? "Copied" : "Copy")))),
      );
  }
}
