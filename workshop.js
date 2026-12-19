const pins = [...document.querySelectorAll('.equipment-pin')];
for (const pin of pins) {
  const panel = document.getElementById(pin.dataset.part);
  pin.hidden = false;
  pin.addEventListener('click', () => {
    panel.open = true;
    panel.querySelector('summary').focus({ preventScroll: true });
    if (matchMedia('(max-width: 560px)').matches) panel.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  });
  panel.addEventListener('toggle', () => pin.setAttribute('aria-pressed', String(panel.open)));
}


const assembly = document.querySelector('.assembly-inspector');
if (assembly) {
  const devices = {
  "iPhone-style phone": [
    [
      "Rear enclosure",
      "shell",
      "The enclosure locates the board, battery, speaker and camera. Transfer buttons and seals only as required by the specific device."
    ],
    [
      "Charging port & speaker",
      "ports",
      "The bottom assembly routes charging and data, and houses the lower speaker. Keep cable routing clear of the frame edges."
    ],
    [
      "Logic board",
      "board",
      "The board connects the processor, storage and radios. Inspect connectors and make sure each flexible cable is aligned before reconnecting it."
    ],
    [
      "Camera modules",
      "camera",
      "The cameras sit against the rear lens openings. Keep dust out and check the modules sit level in the frame."
    ],
    [
      "Battery",
      "battery",
      "The lithium-ion pack supplies power. Avoid bending or puncturing it and follow the service guide for adhesive and connection order."
    ],
    [
      "Display assembly",
      "screen",
      "The display combines the image panel and touch layer. Connect the flex cables, test the display and touch, then seat it using the specified seal."
    ]
  ],
  "Samsung Galaxy-style phone": [
    [
      "Midframe",
      "shell",
      "The frame holds the antennas and locates the main board, battery and display."
    ],
    [
      "USB-C daughterboard",
      "ports",
      "The lower board may carry the USB-C port and microphone. A flex cable links it to the main board."
    ],
    [
      "Main board",
      "board",
      "The main board integrates processing, storage and radio functions. Use the exact board and connector layout for the model."
    ],
    [
      "Camera array",
      "camera",
      "Individual camera modules connect to the main board. Check their seats and keep lens openings free of debris."
    ],
    [
      "Battery & charging layer",
      "battery",
      "On supported models, a wireless charging coil or NFC antenna sits over the battery. Follow the service manual before moving either layer."
    ],
    [
      "OLED display",
      "screen",
      "The display and touch assembly connect through fragile flex cables. Inspect the connectors and test touch before final closure."
    ]
  ],
  "MacBook-style laptop": [
    [
      "Lower case",
      "shell",
      "The bottom case protects the assembly. Track screw lengths and follow the opening sequence for the specific model."
    ],
    [
      "Battery cells",
      "battery",
      "The cells occupy the broad area beneath the palm rest. Disconnect power as the service documentation directs before working on the board."
    ],
    [
      "Logic board",
      "board",
      "The board houses the processor and, on many models, soldered memory and storage. Confirm the specific model before planning upgrades."
    ],
    [
      "Cooling assembly",
      "cooling",
      "Fan-equipped models use a heat sink and fans. Some MacBooks are fanless, so check the actual chassis before inspecting cooling."
    ],
    [
      "Keyboard & trackpad",
      "ports",
      "The input assemblies connect over flex cables. Check the connector locks and test keyboard and trackpad functions after reassembly."
    ],
    [
      "Display & hinges",
      "screen",
      "The lid uses hinge mounts and display connections. Support the display as you work and check camera and screen function after assembly."
    ]
  ],
  "Windows laptop": [
    [
      "Bottom cover",
      "shell",
      "The cover provides access to internal components on serviceable models. Check for hidden fasteners and clips."
    ],
    [
      "Battery",
      "battery",
      "Disconnect the internal battery according to the service manual before reseating parts or cables."
    ],
    [
      "Motherboard",
      "board",
      "The board provides the sockets and connectors. Some laptops have replaceable RAM or storage, while others use soldered components."
    ],
    [
      "RAM & M.2 SSD",
      "modules",
      "Check SO-DIMM generation and the M.2 slot protocol. After installation, verify the memory and storage in firmware."
    ],
    [
      "Fan & heat sink",
      "cooling",
      "The cooling assembly moves heat away from the CPU and GPU. Follow screw markings and thermal-material guidance for the model."
    ],
    [
      "Display, keyboard & trackpad",
      "screen",
      "Check display, keyboard and trackpad flex cables. Test all inputs after reconnecting the battery and before final closure."
    ]
  ],
  "Custom desktop PC": [
    [
      "Case & mounting tray",
      "shell",
      "Mount the motherboard on the correct standoffs. Check cooler and graphics-card clearance before assembly."
    ],
    [
      "Power supply",
      "battery",
      "Choose a unit with appropriate capacity and connectors. Use only modular cables the manufacturer specifies for that PSU."
    ],
    [
      "Motherboard & CPU",
      "board",
      "Check the socket and firmware support. Align the CPU correctly and install the cooler with the specified mounting pressure."
    ],
    [
      "RAM & NVMe SSD",
      "modules",
      "Check the board’s DDR type, recommended DIMM slots, and supported M.2 sizes and protocol."
    ],
    [
      "GeForce RTX graphics card",
      "cooling",
      "Seat the card in the specified PCIe slot, secure the bracket and attach the rated power connectors."
    ],
    [
      "Airflow & final test",
      "screen",
      "Keep cables away from the fans. Verify startup, detected components and temperatures before closing the case."
    ]
  ]
};
  const device = assembly.querySelector('#assembly-device');
  const spacing = assembly.querySelector('#assembly-spacing');
  const model = assembly.querySelector('.assembly-model');
  const photoViewport = assembly.querySelector('.part-photo-viewport');
  const photo = assembly.querySelector('.part-photo');
  const photoLabel = assembly.querySelector('.part-photo-label');
  const phonePhotos = {
    'iPhone-style phone': {file: 'workshop-phone-apple.jpg', ratio: 2.25},
    'Samsung Galaxy-style phone': {file: 'workshop-phone-galaxy.jpg', ratio: 2.25}
  };
  let photoMotion;
  const parts = assembly.querySelector('.assembly-parts');
  const description = assembly.querySelector('.assembly-description');
  const stepCount = assembly.querySelector('.assembly-count');
  let selected = 0;
  let layers = [];
  let buttons = [];
  let deviceParts = [];

  function selectPart(index) {
    selected = (index + deviceParts.length) % deviceParts.length;
    buttons.forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === selected));
      layers[i].toggleAttribute('data-selected', i === selected);
    });
    description.querySelector('h3').textContent = deviceParts[selected][0];
    description.querySelector('p').textContent = deviceParts[selected][2];
    stepCount.value = (selected + 1) + ' / ' + deviceParts.length;
    const source = phonePhotos[device.value];
    photoViewport.hidden = !source;
    if (source) {
      const label = deviceParts[selected][0];
      photo.style.backgroundImage = 'url("./' + source.file + '")';
      photo.style.setProperty('--tile-ratio', source.ratio);
      photo.style.setProperty('--tile-x', selected % 2 === 0 ? '0%' : '100%');
      photo.style.setProperty('--tile-y', Math.floor(selected / 2) * 50 + '%');
      photo.setAttribute('aria-label', label + ' component illustration');
      photoLabel.textContent = label;
      photoMotion?.cancel();
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        photoMotion = photo.animate(
          [{opacity:.5,transform:'translateX(10px) scale(.985)'},{opacity:1,transform:'none'}],
          {duration:245,easing:'cubic-bezier(.2,.8,.2,1)'}
        );
      }
    }
  }
  function setSpacing() {
    model.style.setProperty('--spacing', Number(spacing.value) / 100);
    assembly.querySelector('.assembly-slider output').value = spacing.value + '%';
  }
  function loadDevice() {
    deviceParts = devices[device.value];
    model.dataset.shape = device.value.includes('phone') ? 'phone' : device.value.includes('desktop') ? 'desktop' : 'laptop';
    const source = phonePhotos[device.value];
    model.toggleAttribute('data-photographic', Boolean(source));
    layers = deviceParts.map(([, kind], i) => {
      const layer = document.createElement('div');
      layer.className = 'assembly-layer';
      layer.dataset.kind = kind;
      layer.style.setProperty('--layer', i);
      const surface = document.createElement('span');
      surface.className = 'assembly-surface';
      if (source) {
        surface.style.backgroundImage = 'url("./' + source.file + '")';
        surface.style.backgroundPosition = (i % 2 ? '100%' : '0%') + ' ' + Math.floor(i / 2) * 50 + '%';
      }
      layer.append(surface);
      return layer;
    });
    buttons = deviceParts.map(([label], i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.addEventListener('click', () => selectPart(i));
      return button;
    });
    model.replaceChildren(...layers);
    parts.replaceChildren(...buttons);
    selectPart(0);
  }

  device.replaceChildren(...Object.keys(devices).map(name => new Option(name, name)));
  device.addEventListener('change', loadDevice);
  spacing.addEventListener('input', setSpacing);
  assembly.querySelectorAll('[data-assembly-step]').forEach(button => {
    button.addEventListener('click', () => selectPart(selected + Number(button.dataset.assemblyStep)));
  });
  loadDevice();
  setSpacing();
  assembly.hidden = false;
}
