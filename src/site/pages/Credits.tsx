import { ShapeBadge } from '../../lib/components/shape-badge/ShapeBadge';

const repo = 'https://github.com/DimwitLabs/YouDimwit';

export function Credits() {
  return (
    <>
      <div className="credits-thanks">
        <ShapeBadge shape="cookie12Sided" icon="favorite" size={88} tone="strong" />
        <p className="lead">
          YouDimwit exists because Material You does. Thank you to the Material Design team at Google, who designed the system, wrote it down in the open, and published the numbers behind it.
        </p>
      </div>

      <h2>Material Design</h2>
      <p>
        The design is theirs: the colour system, the type scale, the shapes, the springs and every component this kit builds. The spec is at <a href="https://m3.material.io">m3.material.io</a>, and each page here links to the page it follows. Material Design is Google's. YouDimwit is not affiliated with or endorsed by Google.
      </p>

      <h2>Code and values this kit is built on</h2>
      <ul>
        <li>
          <a href="https://developer.android.com/jetpack/androidx/releases/compose-material3">Compose Material 3</a>, by the Android Open Source Project: the token values for colour roles, type, springs and component measurements, and the shape library this kit ports to TypeScript. Apache 2.0.
        </li>
        <li>
          <a href="https://github.com/material-foundation/material-color-utilities">Material Color Utilities</a>, by Google: the code that grows a whole scheme from one seed colour. Bundled in the package. Apache 2.0.
        </li>
        <li>
          <a href="https://fonts.google.com/specimen/Roboto">Roboto</a> and <a href="https://fonts.google.com/icons">Material Symbols</a>, by Google: the typeface and the icons the components expect.
        </li>
        <li>
          <a href="https://react.dev">React</a>, <a href="https://vite.dev">Vite</a> and <a href="https://vitest.dev">Vitest</a>: what the kit is written in, built with and tested by.
        </li>
      </ul>

      <h2>Where it came from</h2>
      <p>
        <a href="https://ebenezer.dimwit.me">Ebenezer</a> and <a href="https://parcourse.study">Parcourse</a> each had their own take on Material You. This kit grew out of both.
      </p>

      <h2>Licences</h2>
      <p>
        YouDimwit is under the <a href={`${repo}/blob/main/LICENSE`}>MIT licence</a>. The parts that come from Apache 2.0 projects are listed in the <a href={`${repo}/blob/main/NOTICE`}>notice</a>, with the <a href={`${repo}/blob/main/LICENSE-APACHE`}>Apache licence</a> beside it.
      </p>
    </>
  );
}
