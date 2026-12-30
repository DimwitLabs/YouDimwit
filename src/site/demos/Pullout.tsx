import { useState } from 'react';
import { Button } from '../../lib/components/button/Button';
import { Pullout } from '../../lib/components/pullout/Pullout';
import { TextField } from '../../lib/components/text-field/TextField';
import { Frame } from '../examples/Frame';
import './pullout.css';

export function PulloutDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <p className="lead">A tab on the edge that pulls out a panel, for something wanted now and then beside the page: notes on a lesson, a cheat sheet, a chat with support.</p>
      <Frame title="Notes on a lesson" edge>
        <div className="ex-window po-lesson">
          <div className="ex-window-pane po-page">
            <h3>Vectors, what even are they?</h3>
            <p>An arrow in space, a list of numbers, or anything that can be added and scaled. All three are the same idea seen from different sides.</p>
            <p>Add two vectors by putting the second one's tail at the first one's tip. Scale one by stretching it.</p>
          </div>
          <Pullout contained label="Notes" subtitle="Linear algebra, chapter 1" open={open} onOpen={() => setOpen(true)} onClose={() => setOpen(false)} actions={<Button variant="tonal" onClick={() => setOpen(false)}>Save as PDF</Button>}>
            <TextField variant="soft" label="Your notes" multiline rows={7} defaultValue="A vector space is closed under addition and scaling." />
          </Pullout>
        </div>
      </Frame>
      <h2>On a phone and on a desktop</h2>
      <p>Switch the preview to phone to see the difference. It goes by the width of the window, or of the region it is <code>contained</code> in.</p>
      <ul>
        <li><strong>From 600px:</strong> the tab sits halfway up the edge, and the panel slides over part of the page.</li>
        <li><strong>Under 600px:</strong> the tab sits low, near the thumb, and the panel fills the screen. It stays above the keyboard, and its buttons step aside while you type.</li>
      </ul>
    </>
  );
}
