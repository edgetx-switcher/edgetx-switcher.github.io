local done = false
local function esc(s) return (string.gsub(tostring(s), "[%c|\128-\255]", function(c) return string.format("\\x%02x", string.byte(c)) end)) end
local function run()
  if done or getTime() < 300 then return end done = true
  local f = io.open("/probe.txt", "w") local function p(...) local t = {...} local s = "" for i = 1, select("#", ...) do s = s .. (i > 1 and "|" or "") .. esc(t[i]) end io.write(f, s .. "\n") end
  local function sw(i) return i == 0 and "0" or getSwitchName(i) or ("?" .. i) end
  local function src(i) if i == 0 then return "0" end local n = i < 0 and "!" or "" local x = getFieldInfo(math.abs(i)) return n .. (x and x.name or getSourceName(math.abs(i)) or "?") end
  for i = 1, SWITCH_COUNT do p("sw", getSwitchName(i), getSwitchValue(i)) end
  for i = 1, 700 do local x = getFieldInfo(i) p("src", x and x.name, getSourceName(i), x and x.desc, x and x.unit, x and getValue(i)) end
  for i = 0, 63 do local l = model.getLogicalSwitch(i) if l.func ~= 0 then local fam = l.func local bool = (fam >= 7 and fam <= 10) or fam == 17 p("ls", i, l.func, bool and sw(l.v1) or fam == 16 and l.v1 or src(l.v1), bool and fam ~= 10 and sw(l.v2) or (fam >= 11 and fam <= 13) and src(l.v2) or l.v2, l.v3, sw(l["and"]), l.delay, l.duration, l.state, l.persistent) end end
  for i = 0, 63 do local c = model.getCustomFunction(i) if c.switch ~= 0 then p("sf", i, sw(c.switch), c.func, c.name, (c.func == 12 or (c.func == 5 and c.mode == 1)) and src(c.value) or c.value, c.mode, c.param, c.active, c.repetition) end end
  for c = 0, 31 do p("mixn", c, model.getMixesCount(c)) for k = 0, model.getMixesCount(c) - 1 do local m = model.getMix(c, k) p("mix", c, k, m.name, src(m.source), m.weight, m.offset, sw(m.switch), m.curveType, m.curveValue, m.multiplex, m.flightModes, m.carryTrim, m.mixWarn, m.delayPrec, m.delayUp, m.delayDown, m.speedPrec, m.speedUp, m.speedDown) end end
  for c = 0, 31 do p("inn", c, model.getInputsCount(c), model.getInputName and model.getInputName(c)) for k = 0, model.getInputsCount(c) - 1 do local m = model.getInput(c, k) p("in", c, k, m.name, m.inputName, src(m.source), m.scale, m.weight, m.offset, sw(m.switch), m.curveType, m.curveValue, m.trimSource, m.side, m.flightModes) end end
  for c = 0, 31 do local o = model.getOutput(c) p("out", c, o.name, o.min, o.max, o.offset, o.ppmCenter, o.symetrical, o.revert, o.curve) end
  for c = 0, 31 do local o = model.getCurve(c) p("cv", c, o.name, o.type, o.smooth, o.points, table.concat(o.y, ","), o.x and table.concat(o.x, ",")) end
  for c = 0, 8 do local o = model.getFlightMode(c) p("fm", c, o.name, sw(o.switch), o.fadeIn, o.fadeOut, table.concat(o.trimsValues, ","), table.concat(o.trimsModes, ",")) end
  for c = 0, 74 do local o = model.getSensor(c) p("sen", c, o.type, o.name, o.unit, o.prec, o.id, o.instance, o.formula) end
  for c = 0, 2 do local o = model.getTimer(c) p("tm", c, o.mode, o.start, o.value, o.countdownBeep, o.minuteBeep, o.persistent, o.name, o.showElapsed, o.switch and sw(o.switch), o.countdownStart, o.extraHaptic) end
  for c = 0, 2 do local o = model.getModule(c) if o then p("mod", c, o.subType, o.modelId, o.firstChannel, o.channelsCount, o.Type, o.protocol, o.subProtocol, o.channelsOrder) else p("mod", c, "nil") end end
  local o = model.getSwashRing() p("sr", o.type, o.value, o.collectiveSource, o.aileronSource, o.elevatorSource, o.collectiveWeight, o.aileronWeight, o.elevatorWeight)
  o = model.getInfo() p("info", o.name, o.extendedLimits, o.jitterFilter, o.bitmap, o.labels, o.filename)
  o = getGeneralSettings() local ks = {} for k, v in pairs(o) do ks[#ks + 1] = k .. "=" .. tostring(v) end table.sort(ks) p("gen", table.concat(ks, ","))
  for g = 0, 9 do for m = 0, 9 do p("gv", g, m, model.getGlobalVariable(g, m)) end end
  p("gvd", model.getGlobalVariableDetails and (function() local d = model.getGlobalVariableDetails(0) local k = {} for a, b in pairs(d or {}) do k[#k + 1] = a .. "=" .. tostring(b) end table.sort(k) return table.concat(k, ",") end)())
  p("fmn", getFlightMode()) p("fm1", getFlightMode(1)) p("fm12", getFlightMode(12)) p("stk", getStickMode(), defaultStick(0), defaultStick(1), defaultStick(2), defaultStick(3), defaultChannel(0), defaultChannel(1), defaultChannel(2), defaultChannel(3)) p("rssi", getRSSI()) p("gt", getGlobalTimer().session ~= nil) p("ver", getVersion()) p("out0", getOutputValue(0), getOutputValue(5), getOutputValue(40)) p("sv", getSourceValue("sa")) p("sv2", getSourceValue("nothing")) p("sv3", getSourceValue("ls1")) p("si", getSourceInfo("sa") and getSourceInfo("sa").name) p("sid", getSourceIndex("SA") ~= nil, getSourceIndex("sa") ~= nil, getSourceIndex("CH1") ~= nil, getSourceIndex("ch1") ~= nil)
  p("swi", getSwitchInfo and getSwitchInfo(getSwitchIndex("SA" .. CHAR_UP)) and "t") p("tg", getTxGPS()) p("ras", getRAS()) p("ts", getTrainerStatus and getTrainerStatus()) p("use", type(getUsage()), type(getAvailableMemory())) p("shm", getShmVar(0), getShmVar(1), getShmVar(16), getShmVar(17))
  io.close(f)
end
return {run = run}
