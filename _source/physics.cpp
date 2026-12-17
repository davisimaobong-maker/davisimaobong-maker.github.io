// Pure functions exported to the browser. Energy in Wh, current in A.
extern "C" {
double solar(double hours){return 250.0 * 0.75 * hours;}
double demand(){return 120.0 * 5 / 0.9;}
double current(double volts){return volts / (6.0 + 12.0 * 4 / (12 + 4));}
double power(double volts){return volts * current(volts);}
}
