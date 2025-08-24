# This is a skeleton for a Manim two pointers scene
# In a real implementation, you would need to install Manim and its dependencies

"""
To use this scene with Manim properly, you would need:
1. Install Manim: pip install manim
2. Install dependencies like Cairo, ffmpeg, etc.

Then run:
manim -ql two_pointers.py TwoPointers --custom_params=params.json
"""

from manim import *
import json
import sys


class TwoPointers(Scene):
    def construct(self):
        # Robust param parsing with defaults
        param_file = None
        try:
            param_file = [a.split("=")[1] for a in sys.argv if a.startswith("--custom_params=")][0]
        except Exception:
            # No custom params passed; fall back to default inline params
            param_file = None

        params = {}
        if param_file:
            try:
                with open(param_file, "r") as f:
                    params = json.load(f)
            except Exception as e:
                print(f"Warning: couldn't read params file {param_file}: {e}")
                params = {}

        array = params.get("array", [1, 8, 3, 6, 5, 4, 7, 2])
        steps = params.get("steps", [])
        default_step_duration = params.get("default_duration", 0.6)

        # Build visually-pleasing box nodes (square + centered label) and arrange them
        box_nodes = []
        for i, val in enumerate(array):
            sq = Square(side_length=0.9).set_fill(WHITE, 0.06).set_stroke(GRAY_E, 2)
            label = Text(str(val), font_size=32)
            node = VGroup(sq, label).arrange_in_grid(rows=1, cols=2)  # temporary arrange to center
            # center the label on the square
            label.move_to(sq.get_center())
            node = VGroup(sq, label)
            box_nodes.append(node)

        boxes_group = VGroup(*box_nodes).arrange(RIGHT, buff=0.25).move_to(ORIGIN)
        self.play(FadeIn(boxes_group, shift=UP), run_time=0.9)

        # Referenceable list of the square objects for highlighting
        squares = VGroup(*[n[0] for n in box_nodes])

        # ValueTrackers for smooth pointer movement (float -> index)
        left_tracker = ValueTracker(0)
        right_tracker = ValueTracker(len(array) - 1)

        # Pointer visuals (arrow + label)
        def make_pointer(color=BLUE, text=""):
            arr = Arrow(UP * 0.7, DOWN * 0.2, buff=0, stroke_width=6, color=color).scale(0.6)
            lbl = Text(text, font_size=22).next_to(arr, UP, buff=0.06)
            return VGroup(arr, lbl)

        left_pointer = make_pointer(color=YELLOW, text="left")
        right_pointer = make_pointer(color=YELLOW, text="right")

        # Updaters to position pointers above the appropriate box
        def clamp_index(v):
            i = int(round(v))
            return max(0, min(len(box_nodes) - 1, i))

        def left_updater(m):
            i = clamp_index(left_tracker.get_value())
            target = box_nodes[i][0]
            m.move_to(target.get_top() + UP * 0.35)

        def right_updater(m):
            i = clamp_index(right_tracker.get_value())
            target = box_nodes[i][0]
            m.move_to(target.get_top() + UP * 0.35)

        left_pointer.add_updater(left_updater)
        right_pointer.add_updater(right_updater)

        self.add(left_pointer, right_pointer)
        self.play(FadeIn(left_pointer), FadeIn(right_pointer))

        # Updatable sum display (reflects current left/right values)
        def sum_text_fn():
            li = clamp_index(left_tracker.get_value())
            ri = clamp_index(right_tracker.get_value())
            s = array[li] + array[ri]
            return Text(f"Sum: {s}", font_size=28)

        sum_text = always_redraw(lambda: sum_text_fn())
        sum_text.to_edge(DOWN, buff=0.45)
        self.play(Write(sum_text))

        # Helper animations
        def highlight_boxes(indices, color=YELLOW, run_time=0.35):
            rects = VGroup(*[SurroundingRectangle(box_nodes[clamp_index(i)][0], color=color, buff=0.06) for i in indices])
            self.play(*[Create(r) for r in rects], run_time=run_time)
            self.wait(0.12)
            self.play(*[FadeOut(r) for r in rects], run_time=run_time)

        def indicate_cmp(i, j, duration=0.4):
            # quick scale and flash stroke to show comparison
            a = box_nodes[clamp_index(i)][0]
            b = box_nodes[clamp_index(j)][0]
            self.play(a.animate.set_stroke(WHITE, 4), b.animate.set_stroke(WHITE, 4), run_time=duration / 2)
            self.play(a.animate.set_stroke(GRAY_E, 2), b.animate.set_stroke(GRAY_E, 2), run_time=duration / 2)

        def mark_found(i, j):
            a = box_nodes[clamp_index(i)][0]
            b = box_nodes[clamp_index(j)][0]
            self.play(a.animate.set_fill(GREEN, 0.6), b.animate.set_fill(GREEN, 0.6), run_time=0.5)
            pulse = VGroup(a, b)
            self.play(pulse.animate.scale(1.05), run_time=0.15)
            self.play(pulse.animate.scale(1 / 1.05), run_time=0.15)

        # Process steps with smooth tracker animations
        for step in steps:
            op = step.get("op")
            dur = step.get("duration", default_step_duration)

            if op == "compare":
                # compare current left & right
                li = clamp_index(left_tracker.get_value())
                ri = clamp_index(right_tracker.get_value())

                # Visual compare
                indicate_cmp(li, ri, duration=dur)

                # Update sum display (always_redraw handles this)

                # Optional explanation text
                explanation = step.get("explain")
                if explanation:
                    tip = Text(explanation, font_size=26).next_to(sum_text, DOWN, buff=0.25)
                    self.play(Write(tip))
                    self.wait(min(0.6, dur))
                    self.play(FadeOut(tip))

            elif op == "move_left":
                new_left = step.get("left", clamp_index(left_tracker.get_value()) + 1)
                new_left = max(0, min(len(array) - 1, new_left))
                self.play(left_tracker.animate.set_value(new_left), run_time=dur)

            elif op == "move_right":
                new_right = step.get("right", clamp_index(right_tracker.get_value()) - 1)
                new_right = max(0, min(len(array) - 1, new_right))
                self.play(right_tracker.animate.set_value(new_right), run_time=dur)

            elif op == "found":
                # highlight and mark as found
                li = clamp_index(left_tracker.get_value())
                ri = clamp_index(right_tracker.get_value())
                mark_found(li, ri)
                explanation = step.get("explain")
                if explanation:
                    tip = Text(explanation, font_size=26).next_to(sum_text, DOWN, buff=0.25)
                    self.play(Write(tip))
                    self.wait(0.8)
                    self.play(FadeOut(tip))
                # Optionally stop after found
                break

            else:
                # Unknown op -> small pause
                self.wait(0.2)

        # Final polish: a small celebration if any "found" happened, otherwise a gentle fade
        self.wait(0.4)
        self.play(*[m.animate.set_stroke(GRAY_E, 2) for m in squares])
        self.wait(0.6)
